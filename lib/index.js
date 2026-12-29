// lib/types/service.js
import { Service } from "@deepseek-ai/cordis";

// lib/types/proposal-overlay.js
import { createHash } from "node:crypto";
import { lstat as lstat2, mkdir, readdir as readdir2, readFile as readFile2, realpath as realpath2, rm, writeFile as writeFile2 } from "node:fs/promises";
import { dirname, isAbsolute as isAbsolute2, join as join2, relative as relative3, resolve as resolve3 } from "node:path";
import yaml from "js-yaml";

// lib/types/annotations.js
var REVIEW_LINE_RE = /^\s*%%\s*@review\b(.*)$/i;
var REPLY_LINE_RE = /^\s*%%\s*@reply\b(.*)$/i;
function normalizeKind(raw) {
  const value = (raw ?? "").trim().toLowerCase();
  switch (value) {
    case "proposal":
    case "intent":
    case "rationale":
    case "tradeoff":
    case "decision":
    case "change":
    case "design-intent":
      return "proposal";
    case "impl":
    case "todo":
    case "pending-impl":
    case "implement":
    case "code-todo":
    case "handoff":
      return "impl";
    case "drift":
    case "mismatch":
    case "bug":
    case "code-drift":
    case "blocker":
    case "impl-blocker":
      return "drift";
    case "commonality":
    case "duplicate":
    case "duplication":
    case "reuse":
    case "abstract":
      return "commonality";
    case "accidental":
    case "bloat":
    case "overdesign":
    case "over-abstraction":
    case "shallow":
    case "wrapper":
    case "shuffling":
    case "complexity-shift":
      return "accidental";
    case "question":
    case "note":
    case "ask":
      return "question";
    case "design":
    case "warning":
    case "suggestion":
    default:
      return "design";
  }
}
function normalizeStatus(raw) {
  const value = (raw ?? "").trim().toLowerCase();
  if (value === "resolved" || value === "done" || value === "closed") {
    return "resolved";
  }
  return "open";
}
function sanitizeToken(raw) {
  return raw.replace(/[\r\n\t|]/g, " ").replace(/\s+/g, " ").trim();
}
function sanitizeTargets(rawTargets) {
  const seen = /* @__PURE__ */ new Set();
  const cleaned = [];
  for (const item of rawTargets) {
    const token = item.trim().replace(/^@+/, "").replace(/[\r\n|,]/g, "").trim();
    if (token.length === 0)
      continue;
    if (token.toLowerCase() === "diagram") {
      return ["diagram"];
    }
    if (!seen.has(token)) {
      seen.add(token);
      cleaned.push(token);
    }
  }
  return cleaned.length > 0 ? cleaned : ["diagram"];
}
function sanitizeAuthor(raw) {
  const cleaned = (raw ?? "human").trim().replace(/[\s|=,\r\n\t\x00-\x1f]/g, "").slice(0, 64);
  return cleaned.length > 0 ? cleaned : "human";
}
function sanitizeId(raw) {
  if (raw === void 0)
    return void 0;
  const cleaned = raw.trim().replace(/[^A-Za-z0-9_-]/g, "");
  return cleaned.length > 0 ? cleaned : void 0;
}
function sanitizeMessage(raw) {
  return raw.replace(/\r?\n+/g, " ").replace(/\s+/g, " ").trim();
}
function isAnnotationCommentLine(lineText) {
  return REVIEW_LINE_RE.test(lineText) || REPLY_LINE_RE.test(lineText);
}
function stripAnnotationLines(mermaid) {
  if (!mermaid.includes("@review") && !mermaid.includes("@reply")) {
    return mermaid.replace(/[ \t]*(\r?\n)*$/, "");
  }
  const kept = mermaid.split(/\r?\n/).filter((line) => !isAnnotationCommentLine(line));
  let end = kept.length;
  while (end > 0 && kept[end - 1].trim() === "") {
    end -= 1;
  }
  return kept.slice(0, end).join("\n");
}
function parseAnnotationLine(lineText, lineNumber) {
  const match = REVIEW_LINE_RE.exec(lineText);
  if (match === null)
    return null;
  const body = (match[1] ?? "").trim();
  if (body.length === 0)
    return null;
  const pipeIdx = body.indexOf("|");
  const metaPart = pipeIdx >= 0 ? body.slice(0, pipeIdx).trim() : body;
  const rawMessage = pipeIdx >= 0 ? body.slice(pipeIdx + 1).trim() : "";
  const fields = /* @__PURE__ */ new Map();
  const bareTokens = [];
  for (const token of metaPart.split(/\s+/).filter(Boolean)) {
    const eqIdx = token.indexOf("=");
    if (eqIdx > 0) {
      const key = token.slice(0, eqIdx).trim().toLowerCase();
      const val = token.slice(eqIdx + 1).trim();
      if (key.length > 0)
        fields.set(key, val);
    } else {
      bareTokens.push(token);
    }
  }
  const rawTargetsStr = fields.get("targets") ?? fields.get("target") ?? fields.get("nodes") ?? fields.get("node") ?? bareTokens.find((t) => t.startsWith("@")) ?? "diagram";
  const targets = sanitizeTargets(rawTargetsStr.split(","));
  const id = sanitizeId(fields.get("id")) ?? `line-${lineNumber}`;
  const author = sanitizeAuthor(fields.get("author") ?? "ai");
  const kind = normalizeKind(fields.get("kind") ?? fields.get("type"));
  const status = normalizeStatus(fields.get("status"));
  const message = sanitizeMessage(rawMessage.length > 0 ? rawMessage : bareTokens.filter((t) => !t.startsWith("@")).join(" "));
  return {
    id,
    author,
    kind,
    status,
    targets,
    message,
    replies: [],
    line: lineNumber
  };
}
function parseReplyLine(lineText, lineNumber) {
  const match = REPLY_LINE_RE.exec(lineText);
  if (match === null)
    return null;
  const body = (match[1] ?? "").trim();
  if (body.length === 0)
    return null;
  const pipeIdx = body.indexOf("|");
  const metaPart = pipeIdx >= 0 ? body.slice(0, pipeIdx).trim() : body;
  const rawMessage = pipeIdx >= 0 ? body.slice(pipeIdx + 1).trim() : "";
  const fields = /* @__PURE__ */ new Map();
  const bareTokens = [];
  for (const token of metaPart.split(/\s+/).filter(Boolean)) {
    const eqIdx = token.indexOf("=");
    if (eqIdx > 0) {
      const key = token.slice(0, eqIdx).trim().toLowerCase();
      const val = token.slice(eqIdx + 1).trim();
      if (key.length > 0)
        fields.set(key, val);
    } else {
      bareTokens.push(token);
    }
  }
  const to = sanitizeId(fields.get("to") ?? fields.get("id") ?? fields.get("parent") ?? bareTokens[0]);
  if (to === void 0)
    return null;
  const author = sanitizeAuthor(fields.get("author") ?? "human");
  const message = sanitizeMessage(rawMessage.length > 0 ? rawMessage : bareTokens.slice(1).join(" "));
  if (message.length === 0)
    return null;
  return {
    to,
    author,
    message,
    line: lineNumber
  };
}
function parseAnnotations(mermaid) {
  if (!mermaid.includes("@review"))
    return [];
  const lines = mermaid.split(/\r?\n/);
  const annotations = [];
  const byId = /* @__PURE__ */ new Map();
  for (let i = 0; i < lines.length; i += 1) {
    const lineText = lines[i];
    const parsed = parseAnnotationLine(lineText, i + 1);
    if (parsed !== null) {
      const entry = { ...parsed, replies: [] };
      annotations.push(entry);
      byId.set(entry.id, entry);
      continue;
    }
    const reply = parseReplyLine(lineText, i + 1);
    if (reply !== null) {
      const parent = byId.get(reply.to);
      if (parent !== void 0) {
        parent.replies.push({
          author: reply.author,
          message: reply.message,
          line: reply.line
        });
      }
    }
  }
  return annotations;
}
function countOpenAnnotations(mermaid) {
  if (!mermaid.includes("@review"))
    return 0;
  let open = 0;
  const lines = mermaid.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const parsed = parseAnnotationLine(lines[i], i + 1);
    if (parsed !== null && parsed.status === "open")
      open += 1;
  }
  return open;
}
function formatAnnotationLine(annotation) {
  const id = sanitizeId(annotation.id) ?? "r1";
  const author = sanitizeAuthor(annotation.author);
  const kind = normalizeKind(annotation.kind);
  const status = normalizeStatus(annotation.status);
  const targets = sanitizeTargets(annotation.targets).join(",");
  const message = sanitizeToken(annotation.message);
  return `%% @review id=${id} author=${author} kind=${kind} status=${status} targets=${targets} | ${message}`;
}
function formatReplyLine(reply) {
  const to = sanitizeId(reply.to) ?? "r1";
  const author = sanitizeAuthor(reply.author);
  const message = sanitizeToken(reply.message);
  return `%% @reply to=${to} author=${author} | ${message}`;
}
function nextAnnotationId(existing, preferred) {
  const used = new Set(existing.map((a) => a.id));
  const cleanPreferred = sanitizeId(preferred);
  if (cleanPreferred !== void 0 && !used.has(cleanPreferred)) {
    return cleanPreferred;
  }
  let maxNum = 0;
  for (const item of existing) {
    const m = /^r(\d+)$/i.exec(item.id);
    if (m !== null) {
      const n = Number(m[1]);
      if (Number.isFinite(n) && n > maxNum)
        maxNum = n;
    }
  }
  let candidate = maxNum + 1;
  while (used.has(`r${candidate}`))
    candidate += 1;
  return `r${candidate}`;
}
function detectEol(content) {
  return content.includes("\r\n") ? "\r\n" : "\n";
}
function appendAnnotationToMermaid(mermaid, input) {
  const message = sanitizeMessage(input.message);
  if (message.length === 0) {
    throw new Error("Annotation message must not be empty.");
  }
  const existing = parseAnnotations(mermaid);
  const id = nextAnnotationId(existing, input.id);
  const author = sanitizeAuthor(input.author ?? "human");
  const kind = normalizeKind(input.kind);
  const targets = sanitizeTargets(input.targets);
  const lineText = formatAnnotationLine({
    id,
    author,
    kind,
    status: "open",
    targets,
    message
  });
  const eol = detectEol(mermaid);
  const trimmedEnd = mermaid.replace(/[ \t]*(\r?\n)*$/, "");
  const lastNonEmptyLine = trimmedEnd.split(/\r?\n/).at(-1) ?? "";
  const hadAnnotationsAtEnd = existing.length > 0 && isAnnotationCommentLine(lastNonEmptyLine);
  let updated;
  if (trimmedEnd.length === 0) {
    updated = `${lineText}${eol}`;
  } else if (hadAnnotationsAtEnd) {
    updated = `${trimmedEnd}${eol}${lineText}${eol}`;
  } else {
    updated = `${trimmedEnd}${eol}${eol}${lineText}${eol}`;
  }
  const parsed = parseAnnotations(updated);
  const created = parsed.find((a) => a.id === id) ?? {
    id,
    author,
    kind,
    status: "open",
    targets,
    message,
    replies: [],
    line: updated.split(/\r?\n/).length - 1
  };
  return { mermaid: updated, annotation: created };
}
function appendReplyToMermaid(mermaid, annotationId, input) {
  const message = sanitizeMessage(input.message);
  if (message.length === 0) {
    throw new Error("Reply message must not be empty.");
  }
  const eol = detectEol(mermaid);
  const hadTrailingNewline = /\r?\n$/.test(mermaid);
  const rawLines = mermaid.split(/\r?\n/);
  const lines = hadTrailingNewline && rawLines.at(-1) === "" ? rawLines.slice(0, -1) : rawLines;
  let reviewIdx = -1;
  let insertAfterIdx = -1;
  for (let i = 0; i < lines.length; i += 1) {
    const ann = parseAnnotationLine(lines[i], i + 1);
    if (ann !== null && ann.id === annotationId) {
      reviewIdx = i;
      insertAfterIdx = i;
      continue;
    }
    if (reviewIdx >= 0) {
      const reply = parseReplyLine(lines[i], i + 1);
      if (reply !== null && reply.to === annotationId) {
        insertAfterIdx = i;
      }
    }
  }
  if (reviewIdx < 0)
    return { mermaid, found: false };
  const replyLine = formatReplyLine({
    to: annotationId,
    author: sanitizeAuthor(input.author ?? "human"),
    message
  });
  lines.splice(insertAfterIdx + 1, 0, replyLine);
  return {
    mermaid: `${lines.join(eol)}${eol}`,
    found: true
  };
}
function setAnnotationStatusInMermaid(mermaid, annotationId, status) {
  const eol = detectEol(mermaid);
  const lines = mermaid.split(/\r?\n/);
  let found = false;
  for (let i = 0; i < lines.length; i += 1) {
    const parsed = parseAnnotationLine(lines[i], i + 1);
    if (parsed !== null && parsed.id === annotationId) {
      lines[i] = formatAnnotationLine({
        ...parsed,
        status: normalizeStatus(status)
      });
      found = true;
      break;
    }
  }
  if (!found)
    return { mermaid, found: false };
  return { mermaid: lines.join(eol), found: true };
}
function cleanTrailingWhitespaceAfterRemoval(lines, eol) {
  let end = lines.length;
  while (end > 0 && lines[end - 1].trim() === "") {
    end -= 1;
  }
  const kept = lines.slice(0, end);
  return kept.length === 0 ? "" : `${kept.join(eol)}${eol}`;
}
function deleteAnnotationFromMermaid(mermaid, annotationId) {
  const eol = detectEol(mermaid);
  const lines = mermaid.split(/\r?\n/);
  const kept = [];
  let found = false;
  for (let i = 0; i < lines.length; i += 1) {
    const lineText = lines[i];
    const parsed = parseAnnotationLine(lineText, i + 1);
    if (parsed !== null && parsed.id === annotationId) {
      found = true;
      continue;
    }
    const reply = parseReplyLine(lineText, i + 1);
    if (reply !== null && reply.to === annotationId) {
      continue;
    }
    kept.push(lineText);
  }
  if (!found)
    return { mermaid, found: false };
  return { mermaid: cleanTrailingWhitespaceAfterRemoval(kept, eol), found: true };
}
function clearResolvedAnnotationsFromMermaid(mermaid) {
  const eol = detectEol(mermaid);
  const lines = mermaid.split(/\r?\n/);
  const resolvedIds = /* @__PURE__ */ new Set();
  for (let i = 0; i < lines.length; i += 1) {
    const parsed = parseAnnotationLine(lines[i], i + 1);
    if (parsed !== null && parsed.status === "resolved") {
      resolvedIds.add(parsed.id);
    }
  }
  if (resolvedIds.size === 0)
    return { mermaid, removedCount: 0 };
  const kept = [];
  for (let i = 0; i < lines.length; i += 1) {
    const lineText = lines[i];
    const parsed = parseAnnotationLine(lineText, i + 1);
    if (parsed !== null && resolvedIds.has(parsed.id))
      continue;
    const reply = parseReplyLine(lineText, i + 1);
    if (reply !== null && resolvedIds.has(reply.to))
      continue;
    kept.push(lineText);
  }
  return {
    mermaid: cleanTrailingWhitespaceAfterRemoval(kept, eol),
    removedCount: resolvedIds.size
  };
}

// lib/types/git-diff.js
import { execFile } from "node:child_process";
import { realpath } from "node:fs/promises";
import { relative, resolve, sep } from "node:path";
import { promisify } from "node:util";
var execFileAsync = promisify(execFile);
function toPosixPath(p) {
  return sep === "\\" ? p.split(sep).join("/") : p;
}
async function runGit(cwd, args, timeoutMs = 4e3) {
  try {
    const { stdout } = await execFileAsync("git", [...args], {
      cwd,
      timeout: timeoutMs,
      maxBuffer: 4 * 1024 * 1024,
      env: { ...process.env, LC_ALL: "C" }
    });
    return stdout;
  } catch {
    return null;
  }
}
async function resolveArchGitContext(archRoot) {
  const resolvedArchRoot = resolve(archRoot);
  let canonicalArchRoot = resolvedArchRoot;
  try {
    canonicalArchRoot = await realpath(resolvedArchRoot);
  } catch {
  }
  const topOut = await runGit(canonicalArchRoot, ["rev-parse", "--show-toplevel"]);
  if (topOut === null) {
    return { available: false, repoRoot: null, archGitPrefix: null };
  }
  let repoRoot = resolve(topOut.trim());
  try {
    repoRoot = await realpath(repoRoot);
  } catch {
  }
  const rel = toPosixPath(relative(repoRoot, canonicalArchRoot));
  if (rel.startsWith("..")) {
    return { available: false, repoRoot: null, archGitPrefix: null };
  }
  return {
    available: true,
    repoRoot,
    archGitPrefix: rel === "" ? "." : rel
  };
}
async function readHeadDiagram(gitCtx, relativePath) {
  if (!gitCtx.available || gitCtx.repoRoot === null || gitCtx.archGitPrefix === null) {
    return null;
  }
  const gitPath = gitCtx.archGitPrefix === "." ? relativePath : `${gitCtx.archGitPrefix}/${relativePath}`;
  return await runGit(gitCtx.repoRoot, ["show", `HEAD:${gitPath}`]);
}
async function listRawGitChangedDiagrams(gitCtx) {
  const result = /* @__PURE__ */ new Map();
  if (!gitCtx.available || gitCtx.repoRoot === null || gitCtx.archGitPrefix === null) {
    return result;
  }
  const out = await runGit(gitCtx.repoRoot, [
    "status",
    "--porcelain=v1",
    "-uall",
    "--untracked-files=all",
    "--",
    gitCtx.archGitPrefix
  ]);
  if (out === null || out.trim().length === 0)
    return result;
  const prefix = gitCtx.archGitPrefix === "." ? "" : `${gitCtx.archGitPrefix}/`;
  for (const rawLine of out.split(/\r?\n/)) {
    if (rawLine.length < 4)
      continue;
    const xy = rawLine.slice(0, 2);
    let filePath = rawLine.slice(3).trim();
    const arrowIdx = filePath.indexOf(" -> ");
    if (arrowIdx >= 0)
      filePath = filePath.slice(arrowIdx + 4).trim();
    if (filePath.startsWith('"') && filePath.endsWith('"')) {
      filePath = filePath.slice(1, -1);
    }
    const posix2 = toPosixPath(filePath);
    if (!posix2.toLowerCase().endsWith(".mmd"))
      continue;
    if (prefix.length > 0 && !posix2.startsWith(prefix))
      continue;
    const archRel = prefix.length > 0 ? posix2.slice(prefix.length) : posix2;
    if (archRel.length === 0)
      continue;
    if (xy === "??" || xy[0] === "A") {
      result.set(archRel, "added");
    } else if (xy.includes("D") && !xy.includes("A") && !xy.includes("M")) {
      continue;
    } else {
      result.set(archRel, "modified");
    }
  }
  return result;
}
function cleanMermaidLabel(raw) {
  return raw.replace(/<br\s*\/?>/gi, " ").replace(/^["'`]+|["'`]+$/g, "").replace(/\s+/g, " ").trim();
}
function detectDiagramFamily(stripped) {
  for (const line of stripped.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.length === 0 || trimmed.startsWith("%%"))
      continue;
    if (/^(?:flowchart|graph)\b/i.test(trimmed))
      return "flowchart";
    if (/^classDiagram\b/i.test(trimmed))
      return "class";
    if (/^stateDiagram(?:-v2)?\b/i.test(trimmed))
      return "state";
    if (/^sequenceDiagram\b/i.test(trimmed))
      return "sequence";
    if (/^erDiagram\b/i.test(trimmed))
      return "er";
    return "other";
  }
  return "other";
}
function upsertEntity(map, id, label, signature) {
  const cleanId = id.trim();
  if (cleanId.length === 0)
    return;
  const cleanLbl = cleanMermaidLabel(label) || cleanId;
  const sig = (signature ?? cleanLbl).trim();
  const isBareRef = cleanLbl === cleanId && signature === void 0;
  const existing = map.get(cleanId);
  if (existing === void 0) {
    map.set(cleanId, { id: cleanId, label: cleanLbl, signature: sig });
    return;
  }
  if (isBareRef)
    return;
  if (existing.label === existing.id && cleanLbl !== cleanId) {
    map.set(cleanId, { id: cleanId, label: cleanLbl, signature: sig });
  } else if (sig.length > existing.signature.length) {
    map.set(cleanId, { id: cleanId, label: cleanLbl, signature: sig });
  }
}
var FLOWCHART_KEYWORDS = /* @__PURE__ */ new Set([
  "flowchart",
  "graph",
  "subgraph",
  "end",
  "direction",
  "style",
  "classDef",
  "class",
  "click",
  "linkStyle"
]);
function extractFlowchartNodeDefs(line, map) {
  const shapePatterns = [
    /\b([A-Za-z_][A-Za-z0-9_-]*)\s*\[\(([^)]*)\)\]/g,
    /\b([A-Za-z_][A-Za-z0-9_-]*)\s*\(\[([^\]]*)\]\)/g,
    /\b([A-Za-z_][A-Za-z0-9_-]*)\s*\(\(([^)]*)\)\)/g,
    /\b([A-Za-z_][A-Za-z0-9_-]*)\s*\[\[([^\]]*)\]\]/g,
    /\b([A-Za-z_][A-Za-z0-9_-]*)\s*\{\{([^}]*)\}\}/g,
    /\b([A-Za-z_][A-Za-z0-9_-]*)\s*\[\/([^/\]]*)\/\]/g,
    /\b([A-Za-z_][A-Za-z0-9_-]*)\s*\[([^\]]*)\]/g,
    /\b([A-Za-z_][A-Za-z0-9_-]*)\s*\{([^}]*)\}/g,
    /\b([A-Za-z_][A-Za-z0-9_-]*)\s*\(([^)]*)\)/g
  ];
  for (const re of shapePatterns) {
    let m;
    while ((m = re.exec(line)) !== null) {
      const id = m[1];
      if (FLOWCHART_KEYWORDS.has(id))
        continue;
      const label = m[2] ?? id;
      upsertEntity(map, id, label);
    }
  }
}
function extractFlowchartEntities(stripped) {
  const map = /* @__PURE__ */ new Map();
  for (const rawLine of stripped.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.length === 0 || line.startsWith("%%"))
      continue;
    if (/^(?:flowchart|graph|direction|style|classDef|class|click|linkStyle|end)\b/i.test(line)) {
      continue;
    }
    const sub = /^subgraph\s+([A-Za-z_][A-Za-z0-9_-]*)(?:\s*\[([^\]]*)\]|\s+"([^"]*)")?/i.exec(line);
    if (sub !== null) {
      const subId = sub[1];
      const subLabel = sub[2] ?? sub[3] ?? subId;
      upsertEntity(map, subId, subLabel, `subgraph:${cleanMermaidLabel(subLabel)}`);
      continue;
    }
    extractFlowchartNodeDefs(line, map);
    const edgeParts = line.split(/\s*(?:<-->|-->|-.->|==>|---|-\.-)\s*(?:\|[^|]*\|\s*)?/);
    if (edgeParts.length >= 2) {
      for (const part of edgeParts) {
        const bare = /^([A-Za-z_][A-Za-z0-9_-]*)\b/.exec(part.trim());
        if (bare !== null && !FLOWCHART_KEYWORDS.has(bare[1])) {
          upsertEntity(map, bare[1], bare[1]);
        }
      }
    }
  }
  return map;
}
function extractClassEntities(stripped) {
  const map = /* @__PURE__ */ new Map();
  const lines = stripped.split(/\r?\n/);
  let activeClass = null;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.length === 0 || line.startsWith("%%"))
      continue;
    if (activeClass !== null) {
      if (line === "}") {
        const bodyText = activeClass.body.join(" ; ");
        upsertEntity(map, activeClass.id, activeClass.id, bodyText.length > 0 ? `${activeClass.id} { ${bodyText} }` : activeClass.id);
        activeClass = null;
      } else {
        activeClass.body.push(line);
      }
      continue;
    }
    const blockStart = /^class\s+([A-Za-z_][A-Za-z0-9_-]*)(?:\s*~[^~]*~)?(?:\s+"([^"]*)")?\s*\{/.exec(line);
    if (blockStart !== null) {
      activeClass = { id: blockStart[1], body: [] };
      if (line.endsWith("}")) {
        upsertEntity(map, activeClass.id, blockStart[2] ?? activeClass.id, activeClass.id);
        activeClass = null;
      }
      continue;
    }
    const single = /^class\s+([A-Za-z_][A-Za-z0-9_-]*)(?:\s+"([^"]*)")?/.exec(line);
    if (single !== null) {
      upsertEntity(map, single[1], single[2] ?? single[1]);
      continue;
    }
    const memberLine = /^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.+)$/.exec(line);
    if (memberLine !== null) {
      const prev = map.get(memberLine[1]);
      const sig = prev ? `${prev.signature} ; ${memberLine[2]}` : `${memberLine[1]} : ${memberLine[2]}`;
      upsertEntity(map, memberLine[1], prev?.label ?? memberLine[1], sig);
    }
  }
  return map;
}
function extractStateEntities(stripped) {
  const map = /* @__PURE__ */ new Map();
  for (const rawLine of stripped.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.length === 0 || line.startsWith("%%"))
      continue;
    if (/^(?:stateDiagram(?:-v2)?|direction|note|end\s+note|\}|style|classDef|class)\b/i.test(line)) {
      continue;
    }
    const aliasState = /^state\s+"([^"]+)"\s+as\s+([A-Za-z_][A-Za-z0-9_-]*)/.exec(line);
    if (aliasState !== null) {
      upsertEntity(map, aliasState[2], aliasState[1]);
      continue;
    }
    const composite = /^state\s+([A-Za-z_][A-Za-z0-9_-]*)\s*\{/.exec(line);
    if (composite !== null) {
      upsertEntity(map, composite[1], composite[1]);
      continue;
    }
    const desc = /^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.+)$/.exec(line);
    if (desc !== null) {
      upsertEntity(map, desc[1], desc[2]);
      continue;
    }
    const trans = /^(\[\*\]|[A-Za-z_][A-Za-z0-9_-]*)\s*-->\s*(\[\*\]|[A-Za-z_][A-Za-z0-9_-]*)/.exec(line);
    if (trans !== null) {
      if (trans[1] !== "[*]")
        upsertEntity(map, trans[1], trans[1]);
      if (trans[2] !== "[*]")
        upsertEntity(map, trans[2], trans[2]);
    }
  }
  return map;
}
function extractSequenceEntities(stripped) {
  const map = /* @__PURE__ */ new Map();
  let stepIdx = 0;
  for (const rawLine of stripped.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.length === 0 || line.startsWith("%%"))
      continue;
    if (/^(?:sequenceDiagram|autonumber|activate|deactivate|Note|alt|else|opt|loop|par|and|critical|option|break|rect|end)\b/i.test(line)) {
      continue;
    }
    const part = /^(?:participant|actor)\s+([A-Za-z_][A-Za-z0-9_-]*)(?:\s+as\s+(.+))?$/i.exec(line);
    if (part !== null) {
      upsertEntity(map, part[1], part[2] ?? part[1]);
      continue;
    }
    const msg = /^([A-Za-z_][A-Za-z0-9_-]*)\s*(?:->>|-->>|->|-->|-x|--x|-\)|--\))\s*[+-]?([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$/.exec(line);
    if (msg !== null) {
      stepIdx += 1;
      upsertEntity(map, msg[1], msg[1]);
      upsertEntity(map, msg[2], msg[2]);
      const stepText = cleanMermaidLabel(msg[3] ?? "");
      upsertEntity(map, `#${stepIdx}`, stepText || `#${stepIdx}`, `${msg[1]}->${msg[2]}:${stepText}`);
    }
  }
  return map;
}
function extractErEntities(stripped) {
  const map = /* @__PURE__ */ new Map();
  const lines = stripped.split(/\r?\n/);
  let activeEntity = null;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.length === 0 || line.startsWith("%%"))
      continue;
    if (/^(?:erDiagram|direction)\b/i.test(line))
      continue;
    if (activeEntity !== null) {
      if (line === "}") {
        const body = activeEntity.fields.join(" ; ");
        upsertEntity(map, activeEntity.id, activeEntity.id, body.length > 0 ? `${activeEntity.id} { ${body} }` : activeEntity.id);
        activeEntity = null;
      } else {
        activeEntity.fields.push(line.replace(/\s+/g, " "));
      }
      continue;
    }
    const blockStart = /^([A-Za-z_][A-Za-z0-9_-]*)\s*\{$/.exec(line);
    if (blockStart !== null) {
      activeEntity = { id: blockStart[1], fields: [] };
      continue;
    }
    const rel = /^([A-Za-z_][A-Za-z0-9_-]*)\s+[|}o][|o-]--[|o-][|{o]\s+([A-Za-z_][A-Za-z0-9_-]*)\s*:/.exec(line);
    if (rel !== null) {
      upsertEntity(map, rel[1], rel[1]);
      upsertEntity(map, rel[2], rel[2]);
    }
  }
  return map;
}
function extractMermaidEntities(mermaid) {
  const stripped = stripAnnotationLines(mermaid);
  const family = detectDiagramFamily(stripped);
  switch (family) {
    case "flowchart":
      return extractFlowchartEntities(stripped);
    case "class":
      return extractClassEntities(stripped);
    case "state":
      return extractStateEntities(stripped);
    case "sequence":
      return extractSequenceEntities(stripped);
    case "er":
      return extractErEntities(stripped);
    default:
      return /* @__PURE__ */ new Map();
  }
}
function computeLineDiff(baseText, currentText) {
  const a = baseText.length === 0 ? [] : baseText.split(/\r?\n/);
  const b = currentText.length === 0 ? [] : currentText.split(/\r?\n/);
  if (a.length * b.length > 36e4) {
    const fallback = [
      ...a.map((text, idx) => ({ type: "del", text, oldLine: idx + 1 })),
      ...b.map((text, idx) => ({ type: "add", text, newLine: idx + 1 }))
    ];
    return { lines: fallback, addedLines: b.length, removedLines: a.length };
  }
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Uint32Array(n + 1));
  for (let i2 = m - 1; i2 >= 0; i2 -= 1) {
    const row = dp[i2];
    const nextRow = dp[i2 + 1];
    for (let j2 = n - 1; j2 >= 0; j2 -= 1) {
      if (a[i2] === b[j2]) {
        row[j2] = nextRow[j2 + 1] + 1;
      } else {
        const down = nextRow[j2];
        const right = row[j2 + 1];
        row[j2] = down >= right ? down : right;
      }
    }
  }
  const lines = [];
  let i = 0;
  let j = 0;
  let addedLines = 0;
  let removedLines = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      lines.push({ type: "context", text: a[i], oldLine: i + 1, newLine: j + 1 });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      lines.push({ type: "del", text: a[i], oldLine: i + 1 });
      removedLines += 1;
      i += 1;
    } else {
      lines.push({ type: "add", text: b[j], newLine: j + 1 });
      addedLines += 1;
      j += 1;
    }
  }
  while (i < m) {
    lines.push({ type: "del", text: a[i], oldLine: i + 1 });
    removedLines += 1;
    i += 1;
  }
  while (j < n) {
    lines.push({ type: "add", text: b[j], newLine: j + 1 });
    addedLines += 1;
    j += 1;
  }
  return { lines, addedLines, removedLines };
}
function computeDiagramDiff(baseMermaid, currentMermaid, baseRef = "HEAD") {
  const currentBody = stripAnnotationLines(currentMermaid);
  if (baseMermaid === null) {
    const currentEntities2 = extractMermaidEntities(currentBody);
    const nodes2 = Array.from(currentEntities2.values()).map((entity) => ({
      id: entity.id,
      status: "added",
      afterLabel: entity.label
    }));
    const lineDiff2 = computeLineDiff("", currentBody);
    return {
      fileStatus: "added",
      baseRef,
      nodes: nodes2,
      removedNodes: [],
      ...lineDiff2
    };
  }
  const baseBody = stripAnnotationLines(baseMermaid);
  if (baseBody === currentBody) {
    return {
      fileStatus: "unchanged",
      baseRef,
      nodes: [],
      removedNodes: [],
      lines: [],
      addedLines: 0,
      removedLines: 0
    };
  }
  const baseEntities = extractMermaidEntities(baseBody);
  const currentEntities = extractMermaidEntities(currentBody);
  const nodes = [];
  const removedNodes = [];
  for (const [id, cur] of currentEntities) {
    const prev = baseEntities.get(id);
    if (prev === void 0) {
      nodes.push({ id, status: "added", afterLabel: cur.label });
    } else if (prev.signature !== cur.signature || prev.label !== cur.label) {
      nodes.push({
        id,
        status: "modified",
        beforeLabel: prev.label,
        afterLabel: cur.label
      });
    }
  }
  for (const [id, prev] of baseEntities) {
    if (!currentEntities.has(id)) {
      removedNodes.push({ id, label: prev.label });
    }
  }
  const lineDiff = computeLineDiff(baseBody, currentBody);
  return {
    fileStatus: "modified",
    baseRef,
    nodes,
    removedNodes,
    ...lineDiff
  };
}

// lib/types/store.js
import { existsSync, readdirSync, realpathSync, watch } from "node:fs";
import { lstat, readdir, readFile, writeFile } from "node:fs/promises";
import { isAbsolute, join, posix, relative as relative2, resolve as resolve2 } from "node:path";

// lib/types/types.js
var ARCH_DIR_NAME = ".arch";
var EVOLVE_DIR_NAME = ".evolve";
var ArchPathError = class extends Error {
  code = "ARCH_PATH_INVALID";
  constructor(message) {
    super(message);
    this.name = "ArchPathError";
  }
};
var ArchNotFoundError = class extends Error {
  code = "ARCH_NOT_FOUND";
  constructor(message) {
    super(message);
    this.name = "ArchNotFoundError";
  }
};
var ArchAmbiguityError = class extends Error {
  code = "ARCH_AMBIGUOUS";
  candidates;
  constructor(message, candidates) {
    super(message);
    this.name = "ArchAmbiguityError";
    this.candidates = candidates;
  }
};
var ArchNoWorkspaceError = class extends Error {
  code = "ARCH_NO_WORKSPACE";
  constructor(message = "Unable to resolve workspace root for this session.") {
    super(message);
    this.name = "ArchNoWorkspaceError";
  }
};
function inferDiagramKind(relativePath) {
  const base = relativePath.split("/").pop()?.toLowerCase() ?? "";
  const stem = base.endsWith(".mmd") ? base.slice(0, -4) : base;
  if (stem === "context" || stem === "overview" || stem.startsWith("context-") || stem.startsWith("overview-")) {
    return "OVERVIEW";
  }
  if (stem === "domain" || stem.startsWith("domain-")) {
    return "DOMAIN";
  }
  if (stem === "class" || stem.startsWith("class-")) {
    return "CLASS";
  }
  if (stem === "dto" || stem.startsWith("dto-") || stem === "schema" || stem.startsWith("schema-") || stem === "er" || stem.startsWith("er-") || stem === "data" || stem.startsWith("data-")) {
    return "DATA";
  }
  if (stem === "flow" || stem.startsWith("flow-")) {
    return "FLOW";
  }
  if (stem === "seq" || stem === "sequence" || stem.startsWith("seq-") || stem.startsWith("sequence-")) {
    return "SEQUENCE";
  }
  if (stem === "state" || stem.startsWith("state-")) {
    return "STATE";
  }
  return "OTHER";
}

// lib/types/store.js
var DISCOVERY_IGNORED_DIRS = /* @__PURE__ */ new Set(["node_modules", ".git"]);
async function isRealDirectory(path) {
  try {
    const info = await lstat(path);
    return !info.isSymbolicLink() && info.isDirectory();
  } catch {
    return false;
  }
}
function normalizeArchRelativePath(rawPath) {
  const trimmed = rawPath.trim();
  if (trimmed.length === 0) {
    throw new ArchPathError("Diagram path must not be empty.");
  }
  if (trimmed.includes("\0")) {
    throw new ArchPathError("Diagram path must not contain NUL bytes.");
  }
  let normalized = trimmed.replaceAll("\\", "/");
  if (normalized.startsWith("./")) {
    normalized = normalized.slice(2);
  }
  if (normalized === ARCH_DIR_NAME || normalized.startsWith(`${ARCH_DIR_NAME}/`)) {
    normalized = normalized.slice(ARCH_DIR_NAME.length + 1);
  }
  if (normalized.startsWith("/") || isAbsolute(trimmed) || /^[A-Za-z]:\//.test(normalized)) {
    throw new ArchPathError(`Diagram path must be relative to ${ARCH_DIR_NAME}/: ${JSON.stringify(rawPath)}`);
  }
  const segments = normalized.split("/").filter((s) => s.length > 0);
  if (segments.length === 0 || segments.some((s) => s === "." || s === "..")) {
    throw new ArchPathError(`Diagram path escapes ${ARCH_DIR_NAME}/: ${JSON.stringify(rawPath)}`);
  }
  const clean = posix.join(...segments);
  if (!clean.toLowerCase().endsWith(".mmd")) {
    throw new ArchPathError(`Only .mmd diagram files under ${ARCH_DIR_NAME}/ can be read: ${JSON.stringify(rawPath)}`);
  }
  return clean;
}
function isInsideRoot(rootPath, targetPath) {
  const rel = relative2(rootPath, targetPath);
  return rel !== "" && !rel.startsWith("..") && !isAbsolute(rel);
}
function isMissingError(err) {
  const code = err instanceof Error && "code" in err ? err.code : void 0;
  return code === "ENOENT" || code === "ENOTDIR";
}
var FsArchLocator = class {
  async locate(workspaceRoot) {
    const root = resolve2(workspaceRoot);
    const defaultRoot = join(root, ARCH_DIR_NAME);
    if (await isRealDirectory(defaultRoot)) {
      return { state: "FOUND", archRoot: defaultRoot, candidates: [defaultRoot] };
    }
    let frontier = [root];
    while (frontier.length > 0) {
      const candidates = [];
      const next = [];
      for (const dir of frontier) {
        let entries;
        try {
          entries = await readdir(dir, { withFileTypes: true });
        } catch {
          continue;
        }
        for (const entry of entries) {
          const abs = join(dir, entry.name);
          if (entry.name === ARCH_DIR_NAME) {
            if (await isRealDirectory(abs))
              candidates.push(abs);
            continue;
          }
          if (!entry.isDirectory())
            continue;
          if (DISCOVERY_IGNORED_DIRS.has(entry.name))
            continue;
          next.push(abs);
        }
      }
      if (candidates.length > 0) {
        candidates.sort((a, b) => a.localeCompare(b));
        if (candidates.length === 1) {
          return { state: "FOUND", archRoot: candidates[0], candidates };
        }
        return { state: "AMBIGUOUS", archRoot: null, candidates };
      }
      frontier = next;
    }
    return { state: "ABSENT", archRoot: defaultRoot, candidates: [] };
  }
};
var FsArchModelStore = class {
  debounceMs;
  constructor(options) {
    this.debounceMs = options?.debounceMs ?? 80;
  }
  async listFiles(rootDir) {
    const root = resolve2(rootDir);
    try {
      const info = await lstat(root);
      if (info.isSymbolicLink() || !info.isDirectory())
        return [];
    } catch (err) {
      if (isMissingError(err))
        return [];
      throw err;
    }
    const files = [];
    const walk = async (dirAbs, relPrefix) => {
      let entries;
      try {
        entries = await readdir(dirAbs, { withFileTypes: true });
      } catch (err) {
        if (isMissingError(err))
          return;
        throw err;
      }
      for (const entry of entries) {
        if (entry.name.startsWith("."))
          continue;
        if (entry.isSymbolicLink())
          continue;
        const childAbs = join(dirAbs, entry.name);
        const childRel = relPrefix === "" ? entry.name : `${relPrefix}/${entry.name}`;
        if (entry.isDirectory()) {
          await walk(childAbs, childRel);
        } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".mmd")) {
          files.push(childRel);
        }
      }
    };
    await walk(root, "");
    files.sort((a, b) => a.localeCompare(b));
    return files;
  }
  async resolveExistingFileRealPath(rootDir, relativePath) {
    const root = resolve2(rootDir);
    const cleanRel = normalizeArchRelativePath(relativePath);
    const targetAbs = resolve2(root, ...cleanRel.split("/"));
    if (!isInsideRoot(root, targetAbs)) {
      throw new ArchPathError(`Diagram path escapes ${ARCH_DIR_NAME}/: ${JSON.stringify(relativePath)}`);
    }
    try {
      const rootInfo = await lstat(root);
      if (rootInfo.isSymbolicLink() || !rootInfo.isDirectory()) {
        throw new ArchNotFoundError(`Diagram not found (no ${ARCH_DIR_NAME}/ directory in workspace): ${cleanRel}`);
      }
    } catch (err) {
      if (err instanceof ArchNotFoundError)
        throw err;
      if (isMissingError(err)) {
        throw new ArchNotFoundError(`Diagram not found (no ${ARCH_DIR_NAME}/ directory in workspace): ${cleanRel}`);
      }
      throw err;
    }
    const segments = cleanRel.split("/");
    let cursor = root;
    let finalInfo;
    for (let i = 0; i < segments.length; i += 1) {
      cursor = join(cursor, segments[i]);
      let info;
      try {
        info = await lstat(cursor);
      } catch (err) {
        if (isMissingError(err)) {
          throw new ArchNotFoundError(`Diagram not found under ${ARCH_DIR_NAME}/: ${cleanRel}`);
        }
        throw err;
      }
      if (info.isSymbolicLink()) {
        throw new ArchNotFoundError(`Diagram path contains a symbolic link and is skipped: ${cleanRel}`);
      }
      if (i < segments.length - 1 && !info.isDirectory()) {
        throw new ArchNotFoundError(`Diagram path is not a file: ${cleanRel}`);
      }
      finalInfo = info;
    }
    if (finalInfo === void 0 || !finalInfo.isFile()) {
      throw new ArchNotFoundError(`Diagram path is not a file: ${cleanRel}`);
    }
    return targetAbs;
  }
  async read(rootDir, relativePath) {
    const targetReal = await this.resolveExistingFileRealPath(rootDir, relativePath);
    try {
      return await readFile(targetReal, "utf8");
    } catch (err) {
      if (isMissingError(err)) {
        throw new ArchNotFoundError(`Diagram not found under ${ARCH_DIR_NAME}/: ${relativePath}`);
      }
      throw err;
    }
  }
  async writeExisting(rootDir, relativePath, content) {
    const targetReal = await this.resolveExistingFileRealPath(rootDir, relativePath);
    await writeFile(targetReal, content, "utf8");
  }
  watch(workspaceRoot, onChange) {
    const root = resolve2(workspaceRoot);
    let closed = false;
    let timer;
    let workspaceWatcher;
    let workspaceGeneration = 0;
    let fallbackGeneration = 0;
    const fallbackWatchers = /* @__PURE__ */ new Map();
    const retryTimers = /* @__PURE__ */ new Set();
    const retryDelayMs = Math.max(25, this.debounceMs);
    const scheduleEmit = () => {
      if (closed)
        return;
      if (timer !== void 0)
        clearTimeout(timer);
      timer = setTimeout(() => {
        timer = void 0;
        if (!closed)
          onChange();
      }, this.debounceMs);
    };
    const scheduleWatcherRetry = (retry) => {
      if (closed)
        return;
      const retryTimer = setTimeout(() => {
        retryTimers.delete(retryTimer);
        if (!closed)
          retry();
      }, retryDelayMs);
      retryTimers.add(retryTimer);
    };
    const isRelevantArchPath = (filename) => {
      if (filename === null || filename === void 0)
        return true;
      const normalized = String(filename).replaceAll("\\", "/");
      return normalized.split("/").includes(ARCH_DIR_NAME);
    };
    const attachFallbackDir = (dir, retryOnFailure = false) => {
      if (closed || fallbackWatchers.has(dir) || !existsSync(dir))
        return;
      const generation = ++fallbackGeneration;
      try {
        let watcher;
        watcher = watch(dir, (event, filename) => {
          const current = fallbackWatchers.get(dir);
          if (closed || watcher === void 0 || current === void 0 || current.watcher !== watcher || current.generation !== generation) {
            return;
          }
          const normalized = filename === null || filename === void 0 ? null : String(filename).replaceAll("\\", "/");
          if (dir === root) {
            if (normalized === null || normalized.split("/").includes(ARCH_DIR_NAME)) {
              scheduleEmit();
            }
            if (normalized === ARCH_DIR_NAME || normalized !== null && normalized.split("/").includes(ARCH_DIR_NAME)) {
              attachDiscoveredArchDirs();
            }
            return;
          }
          scheduleEmit();
          if (event === "rename")
            attachArchTree(dir);
        });
        watcher.on("error", () => {
          if (closed)
            return;
          const current = fallbackWatchers.get(dir);
          if (watcher === void 0 || current === void 0 || current.watcher !== watcher || current.generation !== generation) {
            return;
          }
          fallbackWatchers.delete(dir);
          try {
            watcher.close();
          } catch {
          }
          scheduleWatcherRetry(() => {
            if (closed || fallbackWatchers.has(dir) || !existsSync(dir))
              return;
            if (dir === root) {
              attachFallbackDir(root, true);
              attachDiscoveredArchDirs();
            } else {
              attachArchTree(dir, true);
            }
          });
        });
        fallbackWatchers.set(dir, { watcher, generation });
      } catch {
        if (retryOnFailure && !closed && existsSync(dir)) {
          scheduleWatcherRetry(() => {
            if (closed || fallbackWatchers.has(dir) || !existsSync(dir))
              return;
            attachFallbackDir(dir, true);
          });
        }
      }
    };
    const attachArchTree = (archRoot, retryOnFailure = false) => {
      const pending = [archRoot];
      while (pending.length > 0) {
        const dir = pending.pop();
        attachFallbackDir(dir, retryOnFailure);
        let entries;
        try {
          entries = readdirSync(dir, { withFileTypes: true });
        } catch {
          continue;
        }
        for (const entry of entries) {
          if (entry.isDirectory() && (!entry.name.startsWith(".") || entry.name === EVOLVE_DIR_NAME)) {
            pending.push(join(dir, entry.name));
          }
        }
      }
    };
    const attachDiscoveredArchDirs = () => {
      const pending = [root];
      while (pending.length > 0) {
        const dir = pending.pop();
        let entries;
        try {
          entries = readdirSync(dir, { withFileTypes: true });
        } catch {
          continue;
        }
        for (const entry of entries) {
          if (!entry.isDirectory())
            continue;
          const abs = join(dir, entry.name);
          if (entry.name === ARCH_DIR_NAME) {
            attachArchTree(abs);
          } else if (!DISCOVERY_IGNORED_DIRS.has(entry.name)) {
            pending.push(abs);
          }
        }
      }
    };
    const attachWorkspaceWatcher = () => {
      if (closed || workspaceWatcher !== void 0 || !existsSync(root))
        return;
      let rootTarget = root;
      try {
        rootTarget = realpathSync(root);
      } catch {
      }
      const generation = ++workspaceGeneration;
      try {
        let watcher;
        watcher = watch(rootTarget, { recursive: true }, (_event, filename) => {
          if (closed || watcher === void 0 || workspaceGeneration !== generation || workspaceWatcher !== watcher)
            return;
          if (isRelevantArchPath(filename))
            scheduleEmit();
        });
        workspaceWatcher = watcher;
        watcher.on("error", () => {
          if (closed)
            return;
          if (watcher === void 0 || workspaceGeneration !== generation || workspaceWatcher !== watcher)
            return;
          workspaceWatcher = void 0;
          workspaceGeneration += 1;
          try {
            watcher.close();
          } catch {
          }
          scheduleWatcherRetry(() => {
            if (closed || workspaceWatcher !== void 0)
              return;
            attachWorkspaceWatcher();
          });
        });
      } catch {
        attachFallbackDir(root);
        attachDiscoveredArchDirs();
      }
    };
    if (existsSync(root))
      attachWorkspaceWatcher();
    return () => {
      closed = true;
      if (timer !== void 0) {
        clearTimeout(timer);
        timer = void 0;
      }
      for (const retryTimer of retryTimers)
        clearTimeout(retryTimer);
      retryTimers.clear();
      if (workspaceWatcher !== void 0) {
        try {
          workspaceWatcher.close();
        } catch {
        }
        workspaceWatcher = void 0;
      }
      for (const entry of fallbackWatchers.values()) {
        try {
          entry.watcher.close();
        } catch {
        }
      }
      fallbackWatchers.clear();
    };
  }
};

// lib/types/proposal-overlay.js
var PROPOSAL_META_FILE = "proposal.yml";
var LIFECYCLE_RECORD_FILE = ".lifecycle.json";
var PROPOSAL_ID_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
var STRATEGIES = ["localize", "model-shift", "refine-and-shift"];
var VERDICTS = ["pending", "keep", "cut", "discuss"];
var STATUSES = ["draft", "approved"];
var ProposalMetadataError = class extends Error {
  code = "ARCH_PROPOSAL_METADATA_INVALID";
  constructor(message) {
    super(message);
    this.name = "ProposalMetadataError";
  }
};
function isMissingError2(err) {
  const code = err instanceof Error && "code" in err ? err.code : void 0;
  return code === "ENOENT" || code === "ENOTDIR";
}
function isInsideRoot2(rootPath, targetPath) {
  const rel = relative3(rootPath, targetPath);
  return rel !== "" && !rel.startsWith("..") && !isAbsolute2(rel);
}
function isPlainObject(raw) {
  return typeof raw === "object" && raw !== null && !Array.isArray(raw);
}
function hashDiagramBody(content) {
  return createHash("sha256").update(stripAnnotationLines(content)).digest("hex");
}
function countAddedNodes(diff) {
  return diff.nodes.filter((node) => node.status === "added").length;
}
function normalizeProposalId(raw) {
  const clean = raw.trim();
  if (!PROPOSAL_ID_RE.test(clean) || clean === "." || clean === "..") {
    throw new ArchPathError(`Invalid evolution proposal id: ${JSON.stringify(raw)}`);
  }
  return clean;
}
function defaultMetadata(id) {
  return {
    title: id,
    status: "draft",
    strategy: "model-shift",
    scope: [],
    summary: "",
    complexity: {
      eliminatedAccidental: [],
      localizedEssential: [],
      newAbstractions: []
    },
    edgeDecisions: [],
    deletedDiagrams: []
  };
}
function metadataFailure(field, expected) {
  return new ProposalMetadataError(`Proposal metadata field "${field}" ${expected}.`);
}
function readOptionalString(raw, field, fallback = "") {
  if (raw === void 0 || raw === null)
    return fallback;
  if (typeof raw !== "string")
    throw metadataFailure(field, "must be a string");
  return raw.trim();
}
function readStrictStringList(raw, field) {
  if (raw === void 0 || raw === null)
    return [];
  if (!Array.isArray(raw))
    throw metadataFailure(field, "must be a list of strings");
  return raw.map((item, index) => {
    if (typeof item !== "string") {
      throw metadataFailure(`${field}[${index}]`, "must be a string");
    }
    const value = item.trim();
    if (value.length === 0) {
      throw metadataFailure(`${field}[${index}]`, "must not be empty");
    }
    return value;
  });
}
function readOptionalEnum(raw, field, allowed, fallback) {
  if (raw === void 0 || raw === null)
    return fallback;
  if (typeof raw !== "string" || !allowed.includes(raw)) {
    throw metadataFailure(field, `must be one of ${allowed.join(" | ")}`);
  }
  return raw;
}
function parseEdgeDecisions(raw) {
  if (raw === void 0 || raw === null)
    return [];
  if (!Array.isArray(raw))
    throw metadataFailure("edgeDecisions", "must be a list");
  const decisions = [];
  const seenIds = /* @__PURE__ */ new Set();
  raw.forEach((item, index) => {
    const prefix = `edgeDecisions[${index}]`;
    if (!isPlainObject(item))
      throw metadataFailure(prefix, "must be an object");
    const idRaw = item.id;
    if (typeof idRaw !== "string" || idRaw.trim().length === 0) {
      throw metadataFailure(`${prefix}.id`, "must be a non-empty string");
    }
    const id = idRaw.trim();
    if (seenIds.has(id))
      throw metadataFailure(`${prefix}.id`, `duplicates edge decision "${id}"`);
    seenIds.add(id);
    const diagramRaw = item.diagram;
    if (typeof diagramRaw !== "string" || diagramRaw.trim().length === 0) {
      throw metadataFailure(`${prefix}.diagram`, "must be a non-empty .mmd path");
    }
    const diagram = normalizeArchRelativePath(diagramRaw);
    if (!Array.isArray(item.targets)) {
      throw metadataFailure(`${prefix}.targets`, "must be a list of strings");
    }
    const targets = item.targets.map((target, targetIndex) => {
      if (typeof target !== "string") {
        throw metadataFailure(`${prefix}.targets[${targetIndex}]`, "must be a string");
      }
      const value = target.trim();
      if (value.length === 0) {
        throw metadataFailure(`${prefix}.targets[${targetIndex}]`, "must not be empty");
      }
      return value;
    });
    const ruleRaw = item.rule;
    const costRaw = item.cost;
    if (typeof ruleRaw !== "string" || ruleRaw.trim().length === 0) {
      throw metadataFailure(`${prefix}.rule`, "must be a non-empty string");
    }
    if (typeof costRaw !== "string" || costRaw.trim().length === 0) {
      throw metadataFailure(`${prefix}.cost`, "must be a non-empty string");
    }
    decisions.push({
      id,
      diagram,
      targets,
      rule: ruleRaw.trim(),
      cost: costRaw.trim(),
      verdict: readOptionalEnum(item.verdict, `${prefix}.verdict`, VERDICTS, "pending")
    });
  });
  return decisions;
}
function parseDeletedDiagrams(raw) {
  const values = readStrictStringList(raw, "deletedDiagrams");
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const value of values) {
    const clean = normalizeArchRelativePath(value);
    if (!seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  }
  return out;
}
function parseProposalMetadata(id, raw) {
  if (raw === void 0 || raw === null)
    return defaultMetadata(id);
  if (!isPlainObject(raw)) {
    throw new ProposalMetadataError("Proposal metadata must be a YAML mapping of contract fields.");
  }
  const titleRaw = raw.title;
  let title;
  if (titleRaw === void 0 || titleRaw === null)
    title = id;
  else if (typeof titleRaw === "string" && titleRaw.trim().length > 0)
    title = titleRaw.trim();
  else
    throw metadataFailure("title", "must be a non-empty string");
  const complexityRaw = raw.complexity;
  if (complexityRaw !== void 0 && complexityRaw !== null && !isPlainObject(complexityRaw)) {
    throw metadataFailure("complexity", "must be an object");
  }
  const complexityObj = isPlainObject(complexityRaw) ? complexityRaw : {};
  return {
    title,
    status: readOptionalEnum(raw.status, "status", STATUSES, "draft"),
    strategy: readOptionalEnum(raw.strategy, "strategy", STRATEGIES, "model-shift"),
    scope: readStrictStringList(raw.scope, "scope"),
    summary: readOptionalString(raw.summary, "summary"),
    complexity: {
      eliminatedAccidental: readStrictStringList(complexityObj.eliminatedAccidental, "complexity.eliminatedAccidental"),
      localizedEssential: readStrictStringList(complexityObj.localizedEssential, "complexity.localizedEssential"),
      newAbstractions: readStrictStringList(complexityObj.newAbstractions, "complexity.newAbstractions")
    },
    edgeDecisions: parseEdgeDecisions(raw.edgeDecisions),
    deletedDiagrams: parseDeletedDiagrams(raw.deletedDiagrams)
  };
}
function resolveEvolveRoot(archRoot) {
  return join2(resolve3(archRoot), EVOLVE_DIR_NAME);
}
async function isRealDirectory2(path) {
  try {
    const info = await lstat2(path);
    return !info.isSymbolicLink() && info.isDirectory();
  } catch (err) {
    if (isMissingError2(err))
      return false;
    throw err;
  }
}
async function resolveExistingProposalDir(archRoot, rawProposalId) {
  const id = normalizeProposalId(rawProposalId);
  const evolveRoot = resolveEvolveRoot(archRoot);
  const dir = resolve3(evolveRoot, id);
  if (!isInsideRoot2(evolveRoot, dir)) {
    throw new ArchPathError(`Evolution proposal escapes ${EVOLVE_DIR_NAME}/: ${id}`);
  }
  if (!await isRealDirectory2(archRoot) || !await isRealDirectory2(evolveRoot)) {
    throw new ArchNotFoundError(`Evolution proposal not found: ${id}`);
  }
  try {
    const info = await lstat2(dir);
    if (info.isSymbolicLink() || !info.isDirectory()) {
      throw new ArchNotFoundError(`Evolution proposal not found: ${id}`);
    }
    const [evolveReal, dirReal] = await Promise.all([realpath2(evolveRoot), realpath2(dir)]);
    if (!isInsideRoot2(evolveReal, dirReal)) {
      throw new ArchPathError(`Evolution proposal symlink escapes ${EVOLVE_DIR_NAME}/: ${id}`);
    }
    return { id, dir: dirReal };
  } catch (err) {
    if (err instanceof ArchNotFoundError || err instanceof ArchPathError)
      throw err;
    if (isMissingError2(err)) {
      throw new ArchNotFoundError(`Evolution proposal not found: ${id}`);
    }
    throw err;
  }
}
async function readMetadataFromDir(proposalDir, id) {
  let raw;
  try {
    raw = await readFile2(join2(proposalDir, PROPOSAL_META_FILE), "utf8");
  } catch (err) {
    if (isMissingError2(err))
      return defaultMetadata(id);
    throw err;
  }
  let loaded;
  try {
    loaded = yaml.load(raw);
  } catch {
    throw new ProposalMetadataError(`Invalid proposal metadata YAML in "${id}".`);
  }
  return parseProposalMetadata(id, loaded);
}
async function writeMetadata(proposalDir, meta, overrides = {}) {
  const edgeDecisions = overrides.edgeDecisions ?? meta.edgeDecisions;
  const nextObj = {
    title: meta.title,
    status: overrides.status ?? meta.status,
    strategy: meta.strategy,
    scope: [...meta.scope],
    summary: meta.summary,
    complexity: {
      eliminatedAccidental: [...meta.complexity.eliminatedAccidental],
      localizedEssential: [...meta.complexity.localizedEssential],
      newAbstractions: [...meta.complexity.newAbstractions]
    },
    edgeDecisions: edgeDecisions.map((decision) => ({
      id: decision.id,
      diagram: decision.diagram,
      targets: [...decision.targets],
      rule: decision.rule,
      cost: decision.cost,
      verdict: decision.verdict
    })),
    deletedDiagrams: [...meta.deletedDiagrams]
  };
  await writeFile2(join2(proposalDir, PROPOSAL_META_FILE), yaml.dump(nextObj, { lineWidth: 120, noRefs: true }), "utf8");
}
var FormalReadFailure = class extends Error {
  reason;
  constructor(reason) {
    super(reason instanceof Error ? reason.message : String(reason));
    this.reason = reason;
    this.name = "FormalReadFailure";
  }
};
async function ensureSandboxTarget(dir, cleanPath) {
  const targetAbs = resolve3(dir, ...cleanPath.split("/"));
  if (!isInsideRoot2(dir, targetAbs)) {
    throw new ArchPathError(`Proposal diagram path escapes sandbox: ${cleanPath}`);
  }
  const dirReal = await realpath2(dir);
  let cursor = dir;
  const segments = cleanPath.split("/");
  for (let index = 0; index < segments.length; index += 1) {
    cursor = join2(cursor, segments[index]);
    try {
      const info = await lstat2(cursor);
      if (info.isSymbolicLink()) {
        throw new ArchPathError(`Proposal diagram path must not contain symlinks: ${cleanPath}`);
      }
      const real = await realpath2(cursor);
      if (!isInsideRoot2(dirReal, real)) {
        throw new ArchPathError(`Proposal diagram path escapes sandbox: ${cleanPath}`);
      }
      if (index < segments.length - 1 && !info.isDirectory()) {
        throw new ArchPathError(`Proposal diagram parent is not a directory: ${cleanPath}`);
      }
    } catch (err) {
      if (isMissingError2(err))
        break;
      throw err;
    }
  }
  return targetAbs;
}
var ProposalOverlay = class {
  store;
  reviewCount;
  constructor(store, reviewCount) {
    this.store = store;
    this.reviewCount = reviewCount;
  }
  /** Resolve the workspace root for a candidate lifecycle target. */
  async resolveWorkspaceRoot(target, signal) {
    return await this.store.resolveWorkspaceRoot(target, signal);
  }
  /** Resolve the modeling root for a candidate lifecycle target. */
  async resolveTreeRoot(workspaceRoot) {
    return await this.store.resolveTreeRoot(workspaceRoot);
  }
  /** Enumerate formal diagram files for candidate convergence checks. */
  async listFiles(rootDir) {
    return await this.store.listFiles(rootDir);
  }
  async readMetadata(archRoot, rawProposalId) {
    const { id, dir } = await resolveExistingProposalDir(archRoot, rawProposalId);
    return await readMetadataFromDir(dir, id);
  }
  async readLifecycleRecord(archRoot, rawProposalId) {
    const { dir } = await resolveExistingProposalDir(archRoot, rawProposalId);
    let raw;
    try {
      raw = await readFile2(join2(dir, LIFECYCLE_RECORD_FILE), "utf8");
    } catch (err) {
      if (isMissingError2(err))
        return void 0;
      throw err;
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return void 0;
    }
    if (!isPlainObject(parsed))
      return void 0;
    const phase = parsed.phase;
    if (phase !== "approved" && phase !== "converging")
      return void 0;
    const approvedFingerprint = typeof parsed.approvedFingerprint === "string" ? parsed.approvedFingerprint : void 0;
    return {
      phase,
      ...approvedFingerprint !== void 0 ? { approvedFingerprint } : {}
    };
  }
  async writeLifecycleRecord(archRoot, rawProposalId, record) {
    const { dir } = await resolveExistingProposalDir(archRoot, rawProposalId);
    await writeFile2(join2(dir, LIFECYCLE_RECORD_FILE), JSON.stringify({
      phase: record.phase,
      ...record.approvedFingerprint !== void 0 ? { approvedFingerprint: record.approvedFingerprint } : {}
    }), "utf8");
  }
  async listProposals(archRoot, baseFiles) {
    const evolveRoot = resolveEvolveRoot(archRoot);
    if (!await isRealDirectory2(archRoot) || !await isRealDirectory2(evolveRoot))
      return [];
    let entries;
    try {
      entries = await readdir2(evolveRoot, { withFileTypes: true });
    } catch (err) {
      if (isMissingError2(err))
        return [];
      throw err;
    }
    const candidateIds = entries.filter((entry) => entry.isDirectory() && !entry.name.startsWith(".") && PROPOSAL_ID_RE.test(entry.name)).map((entry) => entry.name).sort((a, b) => a.localeCompare(b));
    const summaries = [];
    for (const id of candidateIds) {
      try {
        const snapshot = await this.computeSnapshot(archRoot, id, baseFiles);
        summaries.push(snapshot.summary);
      } catch (err) {
        if (err instanceof ArchNotFoundError)
          continue;
        if (err instanceof FormalReadFailure)
          throw err.reason;
        if (err instanceof ProposalMetadataError || err instanceof ArchPathError)
          throw err;
        continue;
      }
    }
    return summaries;
  }
  async inspectSummary(archRoot, rawProposalId, baseFiles) {
    const effectiveBase = baseFiles ?? await this.store.listFiles(archRoot);
    try {
      const snapshot = await this.computeSnapshot(archRoot, rawProposalId, effectiveBase);
      return snapshot.summary;
    } catch (err) {
      if (err instanceof FormalReadFailure)
        throw err.reason;
      throw err;
    }
  }
  async inspectConvergence(archRoot, rawProposalId, baseFiles) {
    const effectiveBase = baseFiles ?? await this.store.listFiles(archRoot);
    try {
      const snapshot = await this.computeSnapshot(archRoot, rawProposalId, effectiveBase);
      return { summary: snapshot.summary, fingerprint: snapshot.fingerprint };
    } catch (err) {
      if (err instanceof FormalReadFailure)
        throw err.reason;
      throw err;
    }
  }
  async readTreeState(archRoot, rawProposalId, baseFiles) {
    let resolved;
    try {
      resolved = await resolveExistingProposalDir(archRoot, rawProposalId);
    } catch (err) {
      if (err instanceof ArchPathError || err instanceof ArchNotFoundError) {
        return { selected: "formal", candidateInvalid: true };
      }
      return { selected: "formal", candidateCleared: true };
    }
    let meta;
    try {
      meta = await readMetadataFromDir(resolved.dir, resolved.id);
    } catch (err) {
      if (err instanceof ProposalMetadataError || err instanceof ArchPathError)
        throw err;
      return { selected: "formal", candidateCleared: true };
    }
    let proposalFiles;
    try {
      proposalFiles = await this.store.listFiles(resolved.dir);
    } catch (err) {
      if (isMissingError2(err))
        return { selected: "formal", candidateInvalid: true };
      return { selected: "formal", candidateCleared: true };
    }
    let snapshot;
    try {
      snapshot = await this.buildSnapshot(archRoot, resolved.id, resolved.dir, meta, proposalFiles, baseFiles);
    } catch (err) {
      if (err instanceof FormalReadFailure)
        throw err.reason;
      if (err instanceof ProposalMetadataError)
        throw err;
      if (err instanceof ArchPathError)
        return { selected: "formal", candidateInvalid: true };
      return { selected: "formal", candidateCleared: true };
    }
    return {
      selected: "candidate",
      proposalId: resolved.id,
      summary: snapshot.summary,
      files: snapshot.files,
      contents: snapshot.contents,
      statuses: snapshot.fileStatuses
    };
  }
  async readDiagram(archRoot, rawProposalId, relativePath) {
    const cleanPath = normalizeArchRelativePath(relativePath);
    let resolved;
    try {
      resolved = await resolveExistingProposalDir(archRoot, rawProposalId);
    } catch (err) {
      if (err instanceof ArchPathError || err instanceof ArchNotFoundError) {
        return await this.fallbackFormalDiagram(archRoot, cleanPath, "candidateInvalid");
      }
      return await this.fallbackFormalDiagram(archRoot, cleanPath, "candidateCleared");
    }
    let meta;
    try {
      meta = await readMetadataFromDir(resolved.dir, resolved.id);
    } catch (err) {
      if (err instanceof ProposalMetadataError || err instanceof ArchPathError)
        throw err;
      return await this.fallbackFormalDiagram(archRoot, cleanPath, "candidateCleared");
    }
    try {
      const candidate = await this.resolveCandidateDiagram(archRoot, resolved.id, resolved.dir, meta, cleanPath, "selection");
      return {
        selected: "candidate",
        proposalId: resolved.id,
        mermaid: candidate.mermaid,
        proposalStatus: candidate.proposalStatus,
        ...candidate.diff !== void 0 ? { diff: candidate.diff } : {}
      };
    } catch (err) {
      if (err instanceof ProposalMetadataError)
        throw err;
      if (err instanceof ArchPathError) {
        return await this.fallbackFormalDiagram(archRoot, cleanPath, "candidateInvalid");
      }
      if (err instanceof ArchNotFoundError) {
        if (err.message.startsWith("Diagram not found in proposal"))
          throw err;
        return await this.fallbackFormalDiagram(archRoot, cleanPath, "candidateInvalid");
      }
      if (err instanceof FormalReadFailure)
        throw err.reason;
      return await this.fallbackFormalDiagram(archRoot, cleanPath, "candidateCleared");
    }
  }
  /**
   * Strict candidate read used by write paths: an invalid/missing candidate
   * fails instead of falling back to formal.
   */
  async readCandidateDiagram(archRoot, rawProposalId, relativePath) {
    const cleanPath = normalizeArchRelativePath(relativePath);
    const { id, dir } = await resolveExistingProposalDir(archRoot, rawProposalId);
    const meta = await readMetadataFromDir(dir, id);
    return await this.resolveCandidateDiagram(archRoot, id, dir, meta, cleanPath, "strict");
  }
  async writeDiagram(archRoot, rawProposalId, relativePath, mermaid) {
    const cleanPath = normalizeArchRelativePath(relativePath);
    const { dir } = await resolveExistingProposalDir(archRoot, rawProposalId);
    const targetAbs = await ensureSandboxTarget(dir, cleanPath);
    await mkdir(dirname(targetAbs), { recursive: true });
    const dirReal = await realpath2(dir);
    const parentReal = await realpath2(dirname(targetAbs));
    if (parentReal !== dirReal && !isInsideRoot2(dirReal, parentReal)) {
      throw new ArchPathError(`Proposal diagram path escapes sandbox: ${cleanPath}`);
    }
    await writeFile2(targetAbs, mermaid, "utf8");
  }
  async setEdgeVerdict(archRoot, rawProposalId, edgeId, verdict, baseFiles) {
    const { id, dir } = await resolveExistingProposalDir(archRoot, rawProposalId);
    const meta = await readMetadataFromDir(dir, id);
    const cleanEdgeId = edgeId.trim();
    const index = meta.edgeDecisions.findIndex((decision) => decision.id === cleanEdgeId);
    if (index === -1) {
      throw new ArchNotFoundError(`Edge decision "${cleanEdgeId}" not found in proposal "${id}".`);
    }
    const updated = meta.edgeDecisions.map((decision, decisionIndex) => decisionIndex === index ? { ...decision, verdict } : decision);
    await writeMetadata(dir, meta, { edgeDecisions: updated });
    return await this.inspectSummary(archRoot, id, baseFiles);
  }
  async updateStatus(archRoot, rawProposalId, status) {
    const { id, dir } = await resolveExistingProposalDir(archRoot, rawProposalId);
    const meta = await readMetadataFromDir(dir, id);
    await writeMetadata(dir, meta, { status });
  }
  async cleanupSiblings(archRoot, keepProposalId) {
    const id = normalizeProposalId(keepProposalId);
    const evolveRoot = resolveEvolveRoot(archRoot);
    let entries;
    try {
      entries = await readdir2(evolveRoot, { withFileTypes: true });
    } catch (err) {
      if (isMissingError2(err))
        return [];
      throw err;
    }
    const discarded = [];
    const failures = [];
    for (const entry of entries) {
      if (!entry.isDirectory() || entry.name.startsWith(".") || entry.name === id)
        continue;
      if (!PROPOSAL_ID_RE.test(entry.name))
        continue;
      const siblingDir = resolve3(evolveRoot, entry.name);
      if (!isInsideRoot2(evolveRoot, siblingDir))
        continue;
      try {
        await rm(siblingDir, { recursive: true, force: true });
        discarded.push(entry.name);
      } catch (err) {
        failures.push(err instanceof Error ? err : new Error(String(err)));
      }
    }
    if (failures.length > 0) {
      const error = new Error(`Failed to clean ${failures.length} unchosen sibling proposal(s): ${failures.map((item) => item.message).join("; ")}`);
      throw error;
    }
    discarded.sort((a, b) => a.localeCompare(b));
    return discarded;
  }
  async cleanupProposal(archRoot, rawProposalId) {
    const evolveRoot = resolveEvolveRoot(archRoot);
    if (rawProposalId === void 0 || rawProposalId.trim().length === 0) {
      await rm(evolveRoot, { recursive: true, force: true });
      return;
    }
    const { dir } = await resolveExistingProposalDir(archRoot, rawProposalId);
    await rm(dir, { recursive: true, force: true });
    let remaining;
    try {
      remaining = await readdir2(evolveRoot);
    } catch (err) {
      if (isMissingError2(err))
        return;
      throw err;
    }
    if (remaining.filter((name2) => !name2.startsWith(".")).length === 0) {
      await rm(evolveRoot, { recursive: true, force: true });
    }
  }
  async fallbackFormalDiagram(archRoot, cleanPath, marker) {
    const mermaid = await this.store.read(archRoot, cleanPath);
    return {
      selected: "formal",
      mermaid,
      ...marker === "candidateInvalid" ? { candidateInvalid: true } : { candidateCleared: true }
    };
  }
  async resolveCandidateDiagram(archRoot, id, dir, meta, cleanPath, mode) {
    let proposalContent = null;
    try {
      proposalContent = await this.store.read(dir, cleanPath);
    } catch (err) {
      if (!(err instanceof ArchNotFoundError))
        throw err;
    }
    let baseContent = null;
    try {
      baseContent = await this.store.read(archRoot, cleanPath);
    } catch (err) {
      if (err instanceof ArchNotFoundError) {
        baseContent = null;
      } else if (mode === "selection") {
        throw new FormalReadFailure(err);
      } else {
        throw err;
      }
    }
    if (proposalContent !== null) {
      if (baseContent === null) {
        const diff2 = computeDiagramDiff(null, proposalContent, "current");
        return {
          mermaid: proposalContent,
          proposalStatus: "added",
          ...diff2.fileStatus === "unchanged" ? {} : { diff: diff2 }
        };
      }
      const diff = computeDiagramDiff(baseContent, proposalContent, "current");
      const changed = diff.fileStatus !== "unchanged";
      return {
        mermaid: proposalContent,
        proposalStatus: changed ? "modified" : "unchanged",
        ...changed ? { diff } : {}
      };
    }
    if (baseContent !== null) {
      const isDeleted = meta.deletedDiagrams.includes(cleanPath);
      return {
        mermaid: baseContent,
        proposalStatus: isDeleted ? "deleted" : "unchanged"
      };
    }
    throw new ArchNotFoundError(`Diagram not found in proposal ${id} or ${ARCH_DIR_NAME}/: ${cleanPath}`);
  }
  async computeSnapshot(archRoot, rawProposalId, baseFiles) {
    const { id, dir } = await resolveExistingProposalDir(archRoot, rawProposalId);
    const meta = await readMetadataFromDir(dir, id);
    const proposalFiles = await this.store.listFiles(dir);
    return await this.buildSnapshot(archRoot, id, dir, meta, proposalFiles, baseFiles);
  }
  async buildSnapshot(archRoot, id, dir, meta, proposalFiles, baseFiles) {
    const baseFileSet = new Set(baseFiles);
    const overlayFiles = new Set(proposalFiles);
    const deletedSet = /* @__PURE__ */ new Set();
    for (const relPath of meta.deletedDiagrams) {
      if (baseFileSet.has(relPath) && !overlayFiles.has(relPath)) {
        deletedSet.add(relPath);
      }
    }
    const effectiveFiles = Array.from(/* @__PURE__ */ new Set([...baseFiles, ...proposalFiles])).sort((a, b) => a.localeCompare(b));
    const contents = /* @__PURE__ */ new Map();
    const fileStatuses = /* @__PURE__ */ new Map();
    const addedDiagrams = [];
    const modifiedDiagrams = [];
    const formalTargets = /* @__PURE__ */ new Map();
    let addedNodes = 0;
    let removedNodes = 0;
    let openAnnotations = 0;
    await Promise.all(effectiveFiles.map(async (relPath) => {
      const fromProposal = overlayFiles.has(relPath);
      let content;
      if (fromProposal) {
        content = await this.store.read(dir, relPath);
      } else {
        try {
          content = await this.store.read(archRoot, relPath);
        } catch (err) {
          if (err instanceof ArchNotFoundError)
            return;
          throw new FormalReadFailure(err);
        }
      }
      contents.set(relPath, content);
      openAnnotations += this.reviewCount !== void 0 ? this.reviewCount.countOpen(content) : countOpenAnnotations(content);
      if (!fromProposal) {
        if (deletedSet.has(relPath)) {
          formalTargets.set(relPath, hashDiagramBody(content));
          removedNodes += computeDiagramDiff(content, "", "current").removedNodes.length;
        }
        return;
      }
      if (!baseFileSet.has(relPath)) {
        formalTargets.set(relPath, "<missing>");
        fileStatuses.set(relPath, "added");
        addedDiagrams.push(relPath);
        addedNodes += countAddedNodes(computeDiagramDiff(null, content, "current"));
        return;
      }
      let baseContent;
      try {
        baseContent = await this.store.read(archRoot, relPath);
      } catch (err) {
        if (err instanceof ArchNotFoundError) {
          formalTargets.set(relPath, "<missing>");
          fileStatuses.set(relPath, "added");
          addedDiagrams.push(relPath);
          addedNodes += countAddedNodes(computeDiagramDiff(null, content, "current"));
          return;
        }
        throw new FormalReadFailure(err);
      }
      formalTargets.set(relPath, hashDiagramBody(baseContent));
      if (stripAnnotationLines(baseContent).trimEnd() !== stripAnnotationLines(content).trimEnd()) {
        fileStatuses.set(relPath, "modified");
        modifiedDiagrams.push(relPath);
        const diff = computeDiagramDiff(baseContent, content, "current");
        addedNodes += countAddedNodes(diff);
        removedNodes += diff.removedNodes.length;
      }
    }));
    for (const relPath of deletedSet) {
      fileStatuses.set(relPath, "deleted");
    }
    addedDiagrams.sort((a, b) => a.localeCompare(b));
    modifiedDiagrams.sort((a, b) => a.localeCompare(b));
    const deletedDiagrams = Array.from(deletedSet).sort((a, b) => a.localeCompare(b));
    const fingerprint = createHash("sha256").update(JSON.stringify(Array.from(formalTargets.entries()).sort(([a], [b]) => a.localeCompare(b)))).digest("hex");
    return {
      id,
      summary: {
        id,
        title: meta.title,
        status: meta.status,
        strategy: meta.strategy,
        scope: meta.scope,
        summary: meta.summary,
        complexity: meta.complexity,
        edgeDecisions: meta.edgeDecisions,
        deletedDiagrams,
        modifiedDiagrams,
        addedDiagrams,
        openAnnotations,
        addedNodes,
        removedNodes
      },
      fingerprint,
      fileStatuses,
      files: effectiveFiles,
      contents
    };
  }
};

// lib/types/proposal-lifecycle.js
import { resolve as resolve4 } from "node:path";
var ProposalLifecycleError = class extends Error {
  code = "ARCH_PROPOSAL_LIFECYCLE_INVALID";
  constructor(message) {
    super(message);
    this.name = "ProposalLifecycleError";
  }
};
function remainingDiffCount(summary) {
  return summary.modifiedDiagrams.length + summary.addedDiagrams.length + summary.deletedDiagrams.length;
}
function summaryFingerprint(summary) {
  return JSON.stringify({
    modified: summary.modifiedDiagrams,
    added: summary.addedDiagrams,
    deleted: summary.deletedDiagrams,
    addedNodes: summary.addedNodes,
    removedNodes: summary.removedNodes,
    openAnnotations: summary.openAnnotations
  });
}
var ProposalLifecycle = class {
  overlay;
  workspace;
  states = /* @__PURE__ */ new Map();
  approvedFingerprints = /* @__PURE__ */ new Map();
  constructor(overlay, workspace) {
    this.overlay = overlay;
    this.workspace = workspace;
  }
  key(archRoot, proposalId) {
    return `${resolve4(archRoot)}::${proposalId}`;
  }
  workspacePort() {
    const port = this.workspace ?? this.overlay;
    if (typeof port.resolveWorkspaceRoot !== "function" || typeof port.resolveTreeRoot !== "function" || typeof port.listFiles !== "function") {
      throw new Error("ProposalLifecycle requires a workspace resolver for target actions.");
    }
    return port;
  }
  async resolveRequiredRoot(target, signal) {
    const port = this.workspacePort();
    const workspaceRoot = await port.resolveWorkspaceRoot(target, signal);
    if (workspaceRoot === void 0)
      throw new ArchNoWorkspaceError();
    const { rootDir, location } = await port.resolveTreeRoot(workspaceRoot);
    if (location.state === "ABSENT") {
      throw new ArchNotFoundError(`No ${ARCH_DIR_NAME}/ directory found in workspace.`);
    }
    return rootDir;
  }
  async resolveOptionalRoot(target, signal) {
    const port = this.workspacePort();
    const workspaceRoot = await port.resolveWorkspaceRoot(target, signal);
    if (workspaceRoot === void 0)
      return void 0;
    const { rootDir, location } = await port.resolveTreeRoot(workspaceRoot);
    if (location.state === "ABSENT")
      return void 0;
    return rootDir;
  }
  async resolveRequiredContext(target, signal) {
    const rootDir = await this.resolveRequiredRoot(target, signal);
    return { rootDir, baseFiles: await this.workspacePort().listFiles(rootDir) };
  }
  async setEdgeVerdict(target, proposalId, edgeId, verdict, baseOrSignal) {
    if (typeof target === "string") {
      const baseFiles2 = Array.isArray(baseOrSignal) ? baseOrSignal : await this.workspacePort().listFiles(target);
      return await this.setEdgeVerdictAtRoot(target, proposalId, edgeId, verdict, baseFiles2);
    }
    const { rootDir, baseFiles } = await this.resolveRequiredContext(target, baseOrSignal);
    return await this.setEdgeVerdictAtRoot(rootDir, proposalId, edgeId, verdict, baseFiles);
  }
  async setEdgeVerdictAtRoot(archRoot, proposalId, edgeId, verdict, baseFiles) {
    const normalizedId = normalizeProposalId(proposalId);
    const state = await this.stateOf(archRoot, normalizedId, baseFiles);
    if (state !== "draft") {
      throw new ProposalLifecycleError(`Cannot change edge verdict for proposal "${normalizedId}" in state "${state}".`);
    }
    return await this.overlay.setEdgeVerdict(archRoot, normalizedId, edgeId, verdict, baseFiles);
  }
  async snapshotConvergence(archRoot, proposalId, baseFiles) {
    if (this.overlay.inspectConvergence !== void 0) {
      return await this.overlay.inspectConvergence(archRoot, proposalId, baseFiles);
    }
    const summary = await this.overlay.inspectSummary(archRoot, proposalId, baseFiles);
    return { summary, fingerprint: summaryFingerprint(summary) };
  }
  async readPersistedRecord(archRoot, proposalId) {
    if (this.overlay.readLifecycleRecord === void 0)
      return void 0;
    try {
      return await this.overlay.readLifecycleRecord(archRoot, proposalId);
    } catch {
      return void 0;
    }
  }
  async persistRecord(archRoot, proposalId, record) {
    if (this.overlay.writeLifecycleRecord === void 0)
      return;
    try {
      await this.overlay.writeLifecycleRecord(archRoot, proposalId, record);
    } catch {
    }
  }
  /**
   * Inspect the lifecycle state without mutating the proposal. An approved
   * proposal becomes converging once formal target state changes from its
   * approved convergence baseline; that phase is persisted through the overlay.
   */
  async stateOf(archRoot, proposalId, baseFiles) {
    const normalizedId = normalizeProposalId(proposalId);
    const stateKey = this.key(archRoot, normalizedId);
    const tracked = this.states.get(stateKey);
    if (tracked === "archived" || tracked === "discarded")
      return tracked;
    const persisted = await this.readPersistedRecord(archRoot, normalizedId);
    if (tracked === "converging" || persisted?.phase === "converging") {
      this.states.set(stateKey, "converging");
      return "converging";
    }
    let state = tracked;
    if (state === void 0) {
      const meta = await this.overlay.readMetadata(archRoot, normalizedId);
      state = meta.status === "approved" ? "approved" : "draft";
      this.states.set(stateKey, state);
    }
    if (state !== "approved")
      return state;
    let snapshot;
    try {
      snapshot = await this.snapshotConvergence(archRoot, normalizedId, baseFiles);
    } catch {
      return "approved";
    }
    const baseline = persisted?.approvedFingerprint ?? this.approvedFingerprints.get(stateKey);
    if (baseline === void 0) {
      this.approvedFingerprints.set(stateKey, snapshot.fingerprint);
      await this.persistRecord(archRoot, normalizedId, {
        phase: "approved",
        approvedFingerprint: snapshot.fingerprint
      });
      return "approved";
    }
    if (snapshot.fingerprint !== baseline) {
      this.states.set(stateKey, "converging");
      await this.persistRecord(archRoot, normalizedId, {
        phase: "converging",
        approvedFingerprint: baseline
      });
      return "converging";
    }
    this.approvedFingerprints.set(stateKey, baseline);
    return "approved";
  }
  /** Approve a request target's proposal after resolving its modeling root and formal baseline. */
  async approveProposal(target, proposalId, signal) {
    const { rootDir, baseFiles } = await this.resolveRequiredContext(target, signal);
    return await this.approve(rootDir, proposalId, baseFiles);
  }
  /**
   * Discard a proposal through a request target. When no modeling root exists
   * this is a successful no-op; an approved proposal with zero convergence
   * diff takes the archive cleanup path, while unreadable metadata remains
   * explicitly cleanable through discard.
   */
  async discardProposal(target, proposalId, signal) {
    const rootDir = await this.resolveOptionalRoot(target, signal);
    if (rootDir === void 0)
      return;
    if (proposalId === void 0 || proposalId.trim().length === 0) {
      await this.discard(rootDir, proposalId);
      return;
    }
    const baseFiles = await this.workspacePort().listFiles(rootDir);
    let shouldArchive = false;
    try {
      const meta = await this.overlay.readMetadata(rootDir, proposalId);
      if (meta.status === "approved") {
        const summary = await this.overlay.inspectSummary(rootDir, proposalId, baseFiles);
        shouldArchive = remainingDiffCount(summary) === 0;
      }
    } catch {
    }
    if (shouldArchive) {
      await this.archive(rootDir, proposalId, baseFiles);
      return;
    }
    await this.discard(rootDir, proposalId);
  }
  /**
   * Draft → Approved. The approved status is written first; sibling cleanup
   * and remaining-diff recalculation are intentionally non-rollback steps.
   */
  async approve(archRoot, proposalId, baseFiles) {
    const normalizedId = normalizeProposalId(proposalId);
    const stateKey = this.key(archRoot, normalizedId);
    const state = await this.stateOf(archRoot, normalizedId);
    if (state !== "draft") {
      throw new ProposalLifecycleError(`Cannot approve proposal "${normalizedId}" from state "${state}".`);
    }
    await this.overlay.updateStatus(archRoot, normalizedId, "approved");
    this.states.set(stateKey, "approved");
    const discardedSiblings = await this.overlay.cleanupSiblings(archRoot, normalizedId);
    const snapshot = await this.snapshotConvergence(archRoot, normalizedId, baseFiles);
    this.approvedFingerprints.set(stateKey, snapshot.fingerprint);
    await this.persistRecord(archRoot, normalizedId, {
      phase: "approved",
      approvedFingerprint: snapshot.fingerprint
    });
    const summary = snapshot.summary;
    return {
      proposalId: summary.id,
      title: summary.title,
      status: "approved",
      modifiedDiagrams: summary.modifiedDiagrams,
      addedDiagrams: summary.addedDiagrams,
      deletedDiagrams: summary.deletedDiagrams,
      discardedSiblings,
      edgeDecisions: summary.edgeDecisions
    };
  }
  /**
   * Approved/Converging → Converging → Archived. Remaining convergence diff
   * must be zero; a change from the approved formal baseline moves an approved
   * proposal into converging, and cleanup failure leaves it in converging and
   * preserves the candidate sandbox.
   */
  async archive(archRoot, proposalId, baseFiles) {
    const normalizedId = normalizeProposalId(proposalId);
    const stateKey = this.key(archRoot, normalizedId);
    const tracked = this.states.get(stateKey);
    if (tracked === "archived" || tracked === "discarded") {
      throw new ProposalLifecycleError(`Proposal "${normalizedId}" is already in terminal state "${tracked}".`);
    }
    const persisted = await this.readPersistedRecord(archRoot, normalizedId);
    let state;
    if (tracked === "converging" || persisted?.phase === "converging") {
      state = "converging";
      this.states.set(stateKey, "converging");
    } else if (tracked === void 0) {
      const meta = await this.overlay.readMetadata(archRoot, normalizedId);
      state = meta.status === "approved" ? "approved" : "draft";
      this.states.set(stateKey, state);
    } else {
      state = tracked;
    }
    if (state !== "approved" && state !== "converging") {
      throw new ProposalLifecycleError(`Cannot archive proposal "${normalizedId}" from state "${state}".`);
    }
    const snapshot = await this.snapshotConvergence(archRoot, normalizedId, baseFiles);
    if (state === "approved") {
      const baseline = persisted?.approvedFingerprint ?? this.approvedFingerprints.get(stateKey);
      if (baseline === void 0) {
        this.approvedFingerprints.set(stateKey, snapshot.fingerprint);
        await this.persistRecord(archRoot, normalizedId, {
          phase: "approved",
          approvedFingerprint: snapshot.fingerprint
        });
      } else if (snapshot.fingerprint !== baseline) {
        state = "converging";
        this.states.set(stateKey, "converging");
        await this.persistRecord(archRoot, normalizedId, {
          phase: "converging",
          approvedFingerprint: baseline
        });
      } else {
        this.approvedFingerprints.set(stateKey, baseline);
      }
    }
    const summary = snapshot.summary;
    if (remainingDiffCount(summary) > 0) {
      throw new ProposalLifecycleError(`Cannot archive proposal "${normalizedId}" while ${remainingDiffCount(summary)} remaining convergence change(s) exist.`);
    }
    if (state !== "converging") {
      const baseline = persisted?.approvedFingerprint ?? this.approvedFingerprints.get(stateKey);
      this.states.set(stateKey, "converging");
      await this.persistRecord(archRoot, normalizedId, {
        phase: "converging",
        ...baseline !== void 0 ? { approvedFingerprint: baseline } : {}
      });
    }
    await this.overlay.cleanupProposal(archRoot, normalizedId);
    this.states.set(stateKey, "archived");
  }
  /**
   * Draft/Approved → Discarded. Cleanup failure preserves the candidate
   * sandbox and leaves the prior state untouched; terminal states reject.
   */
  async discard(archRoot, rawProposalId) {
    if (rawProposalId === void 0 || rawProposalId.trim().length === 0) {
      await this.overlay.cleanupProposal(archRoot);
      const prefix = `${resolve4(archRoot)}::`;
      for (const [stateKey2, state] of this.states) {
        if (!stateKey2.startsWith(prefix))
          continue;
        if (state !== "archived" && state !== "discarded") {
          this.states.set(stateKey2, "discarded");
        }
      }
      return;
    }
    const proposalId = normalizeProposalId(rawProposalId);
    const stateKey = this.key(archRoot, proposalId);
    const tracked = this.states.get(stateKey);
    if (tracked === "archived" || tracked === "discarded") {
      throw new ProposalLifecycleError(`Proposal "${proposalId}" is already in terminal state "${tracked}".`);
    }
    if (tracked === "converging") {
      throw new ProposalLifecycleError(`Cannot discard proposal "${proposalId}" from state "converging".`);
    }
    const persisted = await this.readPersistedRecord(archRoot, proposalId);
    if (persisted?.phase === "converging") {
      throw new ProposalLifecycleError(`Cannot discard proposal "${proposalId}" from state "converging".`);
    }
    if (tracked === void 0 || tracked === "approved") {
      let approved = tracked === "approved";
      if (tracked === void 0) {
        try {
          approved = (await this.overlay.readMetadata(archRoot, proposalId)).status === "approved";
        } catch {
        }
      }
      if (approved) {
        const baseline = persisted?.approvedFingerprint ?? this.approvedFingerprints.get(stateKey);
        if (baseline !== void 0) {
          try {
            const snapshot = await this.snapshotConvergence(archRoot, proposalId);
            if (snapshot.fingerprint !== baseline) {
              throw new ProposalLifecycleError(`Cannot discard proposal "${proposalId}" from state "converging".`);
            }
          } catch (err) {
            if (err instanceof ProposalLifecycleError)
              throw err;
          }
        }
      }
    }
    await this.overlay.cleanupProposal(archRoot, proposalId);
    this.states.set(stateKey, "discarded");
  }
};

// lib/types/review-ledger.js
function applyReviewMutation(current, mutation) {
  switch (mutation.operation) {
    case "add": {
      const { mermaid } = appendAnnotationToMermaid(current, mutation.input);
      return { mermaid, changed: mermaid !== current };
    }
    case "reply": {
      const { mermaid, found } = appendReplyToMermaid(current, mutation.annotationId, mutation.input);
      return { mermaid, changed: found && mermaid !== current };
    }
    case "set-status": {
      const { mermaid, found } = setAnnotationStatusInMermaid(current, mutation.annotationId, mutation.status);
      return { mermaid, changed: found && mermaid !== current };
    }
    case "delete": {
      const { mermaid, found } = deleteAnnotationFromMermaid(current, mutation.annotationId);
      return { mermaid, changed: found && mermaid !== current };
    }
    case "clear-resolved": {
      const { mermaid, removedCount } = clearResolvedAnnotationsFromMermaid(current);
      return { mermaid, changed: removedCount > 0 && mermaid !== current };
    }
  }
}
var ReviewLedger = class {
  store;
  overlay;
  constructor(store, overlay) {
    this.store = store;
    this.overlay = overlay ?? new ProposalOverlay(store, {
      countOpen: (mermaid) => this.countOpen(mermaid)
    });
  }
  countOpen(mermaid) {
    return countOpenAnnotations(mermaid);
  }
  readAnnotations(mermaid) {
    return parseAnnotations(mermaid);
  }
  async resolveWorkspaceRoot(target, signal) {
    if (typeof target === "string")
      return target;
    const workspaceRoot = await this.store.resolveWorkspaceRoot(target, signal);
    if (workspaceRoot === void 0)
      throw new ArchNoWorkspaceError();
    return workspaceRoot;
  }
  async buildFormalDiagram(archRoot, cleanPath, mermaid) {
    const diff = await this.store.diffDiagram(archRoot, cleanPath, mermaid);
    return {
      path: cleanPath,
      kind: inferDiagramKind(cleanPath),
      mermaid,
      annotations: this.readAnnotations(mermaid),
      ...diff !== void 0 ? { diff } : {}
    };
  }
  /**
   * Execute one annotation writeback.
   *
   * Candidate writeback is strict: invalid or missing candidates fail without
   * falling back to formal. The first changing write creates the candidate
   * overlay file (copy-on-write); formal writeback only overwrites an existing
   * formal file. Unchanged sources are never written.
   */
  async apply(target, relativePath, mutation, proposalId, signal) {
    const workspaceRoot = await this.resolveWorkspaceRoot(target, signal);
    const { archRoot, cleanPath } = await this.store.resolveExistingDiagram(workspaceRoot, relativePath);
    if (proposalId !== void 0 && proposalId.trim().length > 0) {
      const resolved = await this.overlay.readCandidateDiagram(archRoot, proposalId, cleanPath);
      const { mermaid: mermaid2, changed: changed2 } = applyReviewMutation(resolved.mermaid, mutation);
      if (changed2) {
        await this.overlay.writeDiagram(archRoot, proposalId, cleanPath, mermaid2);
      }
      const refreshed = changed2 ? await this.overlay.readCandidateDiagram(archRoot, proposalId, cleanPath) : resolved;
      return {
        path: cleanPath,
        kind: inferDiagramKind(cleanPath),
        mermaid: refreshed.mermaid,
        annotations: this.readAnnotations(refreshed.mermaid),
        proposalId: proposalId.trim(),
        proposalStatus: refreshed.proposalStatus,
        ...refreshed.diff !== void 0 ? { diff: refreshed.diff } : {}
      };
    }
    const current = await this.store.read(archRoot, cleanPath);
    const { mermaid, changed } = applyReviewMutation(current, mutation);
    if (changed) {
      await this.store.writeExisting(archRoot, cleanPath, mermaid);
    }
    return await this.buildFormalDiagram(archRoot, cleanPath, mermaid);
  }
  async addAnnotation(target, relativePath, input, proposalId, signal) {
    return await this.apply(target, relativePath, { operation: "add", input }, proposalId, signal);
  }
  async replyAnnotation(target, relativePath, annotationId, input, proposalId, signal) {
    return await this.apply(target, relativePath, { operation: "reply", annotationId, input }, proposalId, signal);
  }
  async setAnnotationStatus(target, relativePath, annotationId, status, proposalId, signal) {
    return await this.apply(target, relativePath, { operation: "set-status", annotationId, status }, proposalId, signal);
  }
  async deleteAnnotation(target, relativePath, annotationId, proposalId, signal) {
    return await this.apply(target, relativePath, { operation: "delete", annotationId }, proposalId, signal);
  }
  async clearResolvedAnnotations(target, relativePath, proposalId, signal) {
    return await this.apply(target, relativePath, { operation: "clear-resolved" }, proposalId, signal);
  }
};

// lib/types/workspace-store.js
import { join as join3, resolve as resolve5 } from "node:path";
function ambiguityError(location) {
  return new ArchAmbiguityError(`Multiple ${ARCH_DIR_NAME}/ directories found at the same shallowest depth: ${location.candidates.join(", ")}. Keep a single ${ARCH_DIR_NAME}/ in the workspace or remove the duplicates.`, location.candidates);
}
async function resolveSessionWorkspaceRoot(ctx, sessionId, signal) {
  const sid = sessionId;
  const live = ctx.get("sessions")?.get(sid);
  if (live !== void 0) {
    const wd = ctx.get("workingDirectory");
    if (wd !== void 0)
      return wd.get(live);
    const sandbox = ctx.get("sandboxPolicy");
    if (sandbox !== void 0)
      return sandbox.resolve({ session: live }).workspaceRoot;
    return live.header.cwd;
  }
  const stored = await ctx.get("sessionPersistence")?.stat(sid, signal === void 0 ? void 0 : { signal });
  if (stored !== void 0) {
    const cached = ctx.get("sessionProjections")?.getProjectionsFromCache(stored.header, ["workingDirectory"])?.values.workingDirectory;
    if (typeof cached === "string" && cached.length > 0)
      return cached;
    if (typeof stored.header.cwd === "string" && stored.header.cwd.length > 0)
      return stored.header.cwd;
  }
  return ctx.get("sandboxPolicy")?.workspaceRoot ?? ctx.get("workingDirectory")?.defaultDirectory;
}
var WorkspaceStore = class {
  ctx;
  store;
  locator;
  watchers = /* @__PURE__ */ new Map();
  constructor(ctx, options) {
    this.ctx = ctx;
    this.store = (options?.storeFactory ?? (() => new FsArchModelStore()))();
    this.locator = (options?.locatorFactory ?? (() => new FsArchLocator()))();
  }
  /** Resolve target workspace or session to its unique workspace root. */
  async resolveWorkspaceRoot(target, signal) {
    if (target.workspaceRoot !== void 0 && target.workspaceRoot.length > 0) {
      return target.workspaceRoot;
    }
    if (target.sessionId !== void 0 && target.sessionId.length > 0 && this.ctx !== void 0) {
      return await resolveSessionWorkspaceRoot(this.ctx, target.sessionId, signal);
    }
    return void 0;
  }
  /** Resolve the tree root; absent roots fall back to the default workspace `.arch/`. */
  async resolveTreeRoot(workspaceRoot) {
    const location = await this.locator.locate(workspaceRoot);
    if (location.state === "AMBIGUOUS")
      throw ambiguityError(location);
    const rootDir = location.archRoot ?? join3(resolve5(workspaceRoot), ARCH_DIR_NAME);
    return { rootDir, location };
  }
  /** Validate the caller path first, then resolve the existing modeling root. */
  async resolveExistingDiagram(workspaceRoot, relativePath) {
    const cleanPath = normalizeArchRelativePath(relativePath);
    const location = await this.locator.locate(workspaceRoot);
    if (location.state === "AMBIGUOUS")
      throw ambiguityError(location);
    if (location.state === "ABSENT" || location.archRoot === null) {
      throw new ArchNotFoundError(`Diagram not found (no ${ARCH_DIR_NAME}/ directory in workspace): ${cleanPath}`);
    }
    return { archRoot: location.archRoot, cleanPath };
  }
  async listFiles(rootDir) {
    return await this.store.listFiles(rootDir);
  }
  async read(rootDir, relativePath) {
    return await this.store.read(rootDir, relativePath);
  }
  async writeExisting(rootDir, relativePath, content) {
    await this.store.writeExisting(rootDir, relativePath, content);
  }
  /**
   * Subscribe to shared workspace changes. Multiple subscribers share one
   * underlying watcher; listener failures are isolated and removing the last
   * subscriber releases the watcher.
   */
  watch(workspaceRoot, listener) {
    const key = resolve5(workspaceRoot);
    let entry = this.watchers.get(key);
    if (entry === void 0) {
      const listeners = /* @__PURE__ */ new Set();
      const notify = (location) => {
        const event = {
          rootDir: location.archRoot ?? join3(key, ARCH_DIR_NAME),
          reason: "changed",
          timestamp: Date.now()
        };
        for (const cb of [...listeners]) {
          try {
            cb(event);
          } catch {
          }
        }
      };
      const stopWatch = this.store.watch(key, () => {
        void this.locator.locate(key).then((location) => notify(location)).catch(() => notify({ state: "ABSENT", archRoot: join3(key, ARCH_DIR_NAME), candidates: [] }));
      });
      entry = { listeners, stopWatch };
      this.watchers.set(key, entry);
    }
    entry.listeners.add(listener);
    let active = true;
    return () => {
      if (!active)
        return;
      active = false;
      const current = this.watchers.get(key);
      if (current === void 0)
        return;
      current.listeners.delete(listener);
      if (current.listeners.size === 0) {
        current.stopWatch();
        this.watchers.delete(key);
      }
    };
  }
  /** Compare current diagram contents with the Git HEAD baseline without counting review comment changes. */
  async inspectTreeChanges(rootDir, contents) {
    const gitCtx = await resolveArchGitContext(rootDir);
    if (!gitCtx.available) {
      return { baselineAvailable: false, statuses: /* @__PURE__ */ new Map() };
    }
    if (contents.size === 0) {
      return { baselineAvailable: true, statuses: /* @__PURE__ */ new Map() };
    }
    const rawGitStatuses = await listRawGitChangedDiagrams(gitCtx);
    const statuses = /* @__PURE__ */ new Map();
    await Promise.all([...contents.entries()].map(async ([relPath, content]) => {
      const rawStatus = rawGitStatuses.get(relPath);
      if (rawStatus === "added") {
        statuses.set(relPath, "added");
      } else if (rawStatus === "modified") {
        const headContent = await readHeadDiagram(gitCtx, relPath);
        if (headContent === null) {
          statuses.set(relPath, "added");
        } else if (stripAnnotationLines(headContent) !== stripAnnotationLines(content)) {
          statuses.set(relPath, "modified");
        }
      }
    }));
    return { baselineAvailable: true, statuses };
  }
  /** Compute one diagram's baseline diff; unavailable baseline or unchanged bodies produce no diff. */
  async diffDiagram(archRoot, cleanPath, mermaid) {
    const gitCtx = await resolveArchGitContext(archRoot);
    if (!gitCtx.available)
      return void 0;
    const rawStatuses = await listRawGitChangedDiagrams(gitCtx);
    const rawStatus = rawStatuses.get(cleanPath);
    if (rawStatus === void 0)
      return void 0;
    const headContent = rawStatus === "added" ? null : await readHeadDiagram(gitCtx, cleanPath);
    const computed = computeDiagramDiff(headContent, mermaid, "HEAD");
    return computed.fileStatus === "unchanged" ? void 0 : computed;
  }
  /** Release every shared watcher owned by this store. */
  dispose() {
    for (const entry of this.watchers.values()) {
      entry.stopWatch();
    }
    this.watchers.clear();
  }
};

// lib/types/view-query.js
function buildArchTreeNodes(relativeFiles, openCounts, gitStatuses, proposalStatuses) {
  const root = {
    name: "",
    path: "",
    dirs: /* @__PURE__ */ new Map(),
    files: []
  };
  for (const relPath of relativeFiles) {
    const parts = relPath.split("/").filter(Boolean);
    if (parts.length === 0)
      continue;
    let cursor = root;
    for (let i = 0; i < parts.length - 1; i += 1) {
      const segment = parts[i];
      const nextPath = cursor.path === "" ? segment : `${cursor.path}/${segment}`;
      let child = cursor.dirs.get(segment);
      if (child === void 0) {
        child = { name: segment, path: nextPath, dirs: /* @__PURE__ */ new Map(), files: [] };
        cursor.dirs.set(segment, child);
      }
      cursor = child;
    }
    const fileName = parts[parts.length - 1];
    const open = openCounts?.get(relPath) ?? 0;
    const gitStatus = gitStatuses?.get(relPath);
    const proposalStatus = proposalStatuses?.get(relPath);
    cursor.files.push({
      name: fileName,
      path: relPath,
      type: "DIAGRAM",
      kind: inferDiagramKind(relPath),
      ...open > 0 ? { openAnnotations: open } : {},
      ...gitStatus !== void 0 ? { gitStatus } : {},
      ...proposalStatus !== void 0 ? { proposalStatus } : {},
      children: []
    });
  }
  const freeze = (dir) => {
    const dirNodes = Array.from(dir.dirs.values()).sort((a, b) => a.name.localeCompare(b.name)).map((sub) => {
      const children = freeze(sub);
      const totalOpen = children.reduce((sum, item) => sum + (item.openAnnotations ?? 0), 0);
      const totalChanged = children.reduce((sum, item) => sum + (item.type === "DIR" ? item.changedCount ?? 0 : item.gitStatus !== void 0 || item.proposalStatus !== void 0 ? 1 : 0), 0);
      return {
        name: sub.name,
        path: sub.path,
        type: "DIR",
        ...totalOpen > 0 ? { openAnnotations: totalOpen } : {},
        ...totalChanged > 0 ? { changedCount: totalChanged } : {},
        children
      };
    });
    const fileNodes = [...dir.files].sort((a, b) => a.name.localeCompare(b.name));
    return [...dirNodes, ...fileNodes];
  };
  return freeze(root);
}
var ViewQuery = class {
  store;
  overlay;
  review;
  constructor(store, overlay = new ProposalOverlay(store), review) {
    this.store = store;
    this.overlay = overlay;
    this.review = review ?? new ReviewLedger(store, overlay);
  }
  async resolveWorkspaceRoot(target, signal) {
    if (typeof target === "string")
      return target;
    const workspaceRoot = await this.store.resolveWorkspaceRoot(target, signal);
    if (workspaceRoot === void 0)
      throw new ArchNoWorkspaceError();
    return workspaceRoot;
  }
  collectOpenCounts(contents) {
    const openCounts = /* @__PURE__ */ new Map();
    for (const [relPath, content] of contents) {
      const count = this.review.countOpen(content);
      if (count > 0)
        openCounts.set(relPath, count);
    }
    return openCounts;
  }
  async buildFormalDiagram(archRoot, cleanPath, mermaid) {
    const diff = await this.store.diffDiagram(archRoot, cleanPath, mermaid);
    return {
      path: cleanPath,
      kind: inferDiagramKind(cleanPath),
      mermaid,
      annotations: this.review.readAnnotations(mermaid),
      ...diff !== void 0 ? { diff } : {}
    };
  }
  /**
   * Project the tree for the selected revision. A missing modeling root is an
   * empty non-error tree; root/path/read failures propagate to the boundary.
   */
  async getTree(target, proposalId, signal) {
    const workspaceRoot = await this.resolveWorkspaceRoot(target, signal);
    const { rootDir, location } = await this.store.resolveTreeRoot(workspaceRoot);
    const rootMissing = location.state === "ABSENT";
    const files = rootMissing ? [] : await this.store.listFiles(rootDir);
    const proposals = await this.overlay.listProposals(rootDir, files);
    let fallbackFlags = {};
    let selectedProposalId;
    const normalizedProposalId = proposalId?.trim();
    if (normalizedProposalId !== void 0 && normalizedProposalId.length > 0) {
      const selection = await this.overlay.readTreeState(rootDir, normalizedProposalId, files);
      if (selection.selected === "candidate") {
        selectedProposalId = selection.proposalId ?? normalizedProposalId;
        if (rootMissing) {
          return {
            rootDir,
            nodes: [],
            proposalId: selectedProposalId,
            ...proposals.length > 0 ? { proposals } : {}
          };
        }
        const openCounts2 = this.collectOpenCounts(selection.contents ?? /* @__PURE__ */ new Map());
        const baseline2 = await this.store.inspectTreeChanges(rootDir, /* @__PURE__ */ new Map());
        const statuses = selection.statuses ?? /* @__PURE__ */ new Map();
        return {
          rootDir,
          nodes: buildArchTreeNodes(selection.files ?? files, openCounts2, void 0, statuses),
          ...baseline2.baselineAvailable ? { gitAvailable: true } : {},
          ...statuses.size > 0 ? { changedCount: statuses.size } : {},
          proposalId: selectedProposalId,
          ...proposals.length > 0 ? { proposals } : {}
        };
      }
      if (selection.candidateInvalid)
        fallbackFlags = { candidateInvalid: true };
      else if (selection.candidateCleared)
        fallbackFlags = { candidateCleared: true };
    }
    if (rootMissing) {
      return {
        rootDir,
        nodes: [],
        ...proposals.length > 0 ? { proposals } : {},
        ...fallbackFlags
      };
    }
    const contents = /* @__PURE__ */ new Map();
    await Promise.all(files.map(async (relPath) => {
      contents.set(relPath, await this.store.read(rootDir, relPath));
    }));
    const openCounts = this.collectOpenCounts(contents);
    const baseline = await this.store.inspectTreeChanges(rootDir, contents);
    const changedCount = baseline.statuses.size;
    return {
      rootDir,
      nodes: buildArchTreeNodes(files, openCounts, baseline.statuses),
      ...baseline.baselineAvailable ? { gitAvailable: true } : {},
      ...changedCount > 0 ? { changedCount } : {},
      ...proposals.length > 0 ? { proposals } : {},
      ...fallbackFlags
    };
  }
  /**
   * Project one effective diagram for the selected revision, including parsed
   * annotation threads, baseline/candidate diff and candidate fallback flags.
   */
  async readDiagram(target, relativePath, proposalId, signal) {
    const workspaceRoot = await this.resolveWorkspaceRoot(target, signal);
    const { archRoot, cleanPath } = await this.store.resolveExistingDiagram(workspaceRoot, relativePath);
    if (proposalId !== void 0 && proposalId.trim().length > 0) {
      const selection = await this.overlay.readDiagram(archRoot, proposalId, cleanPath);
      if (selection.selected === "formal") {
        const diagram = await this.buildFormalDiagram(archRoot, cleanPath, selection.mermaid);
        return {
          ...diagram,
          ...selection.candidateInvalid ? { candidateInvalid: true } : {},
          ...selection.candidateCleared ? { candidateCleared: true } : {}
        };
      }
      return {
        path: cleanPath,
        kind: inferDiagramKind(cleanPath),
        mermaid: selection.mermaid,
        annotations: this.review.readAnnotations(selection.mermaid),
        proposalId: selection.proposalId,
        proposalStatus: selection.proposalStatus,
        ...selection.diff !== void 0 ? { diff: selection.diff } : {}
      };
    }
    const mermaid = await this.store.read(archRoot, cleanPath);
    return await this.buildFormalDiagram(archRoot, cleanPath, mermaid);
  }
};

// lib/types/view-stream.js
var DEFAULT_HEARTBEAT_MS = 25e3;
function normalizeSelection(proposalId) {
  if (proposalId === void 0)
    return void 0;
  const trimmed = proposalId.trim();
  return trimmed.length > 0 ? trimmed : void 0;
}
function errorPayload(error) {
  if (error instanceof ArchAmbiguityError) {
    return { code: "ambiguous", message: error.message };
  }
  return {
    code: "read-failed",
    message: error instanceof Error ? error.message : String(error)
  };
}
var ViewStream = class {
  store;
  query;
  constructor(store, query) {
    this.store = store;
    this.query = query;
  }
  /**
   * Resolve the target, acquire its shared watcher and push the initial frame.
   * Entry errors (no workspace/ambiguity) reject before a stream is returned;
   * query errors after subscription become error frames.
   */
  async open(target, options) {
    const workspaceRoot = await this.store.resolveWorkspaceRoot(target, options.signal);
    if (workspaceRoot === void 0) {
      throw new ArchNoWorkspaceError();
    }
    if (options.signal?.aborted) {
      return { rebind: async () => {
      }, close: () => {
      } };
    }
    let closed = false;
    let generation = 0;
    let proposalId = normalizeSelection(options.proposalId);
    const heartbeatMs = options.heartbeatMs ?? DEFAULT_HEARTBEAT_MS;
    let heartbeatTimer;
    let stopWatch;
    let awaitingReady = true;
    let pendingChange = false;
    let lastCandidateInvalid = false;
    let lastCandidateCleared = false;
    const emit = (frame) => {
      if (closed)
        return;
      try {
        options.onFrame(frame);
      } catch {
      }
    };
    const startHeartbeat = () => {
      if (closed || heartbeatTimer !== void 0)
        return;
      heartbeatTimer = setInterval(() => {
        emit({
          type: "heartbeat",
          proposalId: proposalId ?? null,
          tree: null,
          candidateInvalid: lastCandidateInvalid,
          candidateCleared: lastCandidateCleared,
          error: null,
          timestamp: Date.now()
        });
      }, heartbeatMs);
    };
    const pushSelection = async (type) => {
      const ticket = ++generation;
      try {
        const tree = await this.query.getTree({ workspaceRoot }, proposalId, options.signal);
        if (closed || ticket !== generation)
          return;
        lastCandidateInvalid = tree.candidateInvalid === true;
        lastCandidateCleared = tree.candidateCleared === true;
        emit({
          type,
          proposalId: proposalId ?? null,
          tree,
          candidateInvalid: lastCandidateInvalid,
          candidateCleared: lastCandidateCleared,
          error: null,
          timestamp: Date.now()
        });
        startHeartbeat();
      } catch (error) {
        if (closed || ticket !== generation)
          return;
        emit({
          type: "error",
          proposalId: proposalId ?? null,
          tree: null,
          candidateInvalid: lastCandidateInvalid,
          candidateCleared: lastCandidateCleared,
          error: errorPayload(error),
          timestamp: Date.now()
        });
      }
    };
    const close = () => {
      if (closed)
        return;
      closed = true;
      generation += 1;
      if (heartbeatTimer !== void 0) {
        clearInterval(heartbeatTimer);
        heartbeatTimer = void 0;
      }
      const release = stopWatch;
      stopWatch = void 0;
      release?.();
      options.signal?.removeEventListener("abort", close);
    };
    stopWatch = this.store.watch(workspaceRoot, () => {
      if (awaitingReady) {
        pendingChange = true;
        return;
      }
      void pushSelection("changed");
    });
    options.signal?.addEventListener("abort", close, { once: true });
    await pushSelection("ready");
    awaitingReady = false;
    if (pendingChange && !closed) {
      pendingChange = false;
      void pushSelection("changed");
    }
    if (closed) {
      return { rebind: async () => {
      }, close: () => {
      } };
    }
    return {
      rebind: async (nextProposalId) => {
        if (closed)
          return;
        proposalId = normalizeSelection(nextProposalId);
        lastCandidateInvalid = false;
        lastCandidateCleared = false;
        awaitingReady = true;
        await pushSelection("ready");
        awaitingReady = false;
        if (pendingChange && !closed) {
          pendingChange = false;
          void pushSelection("changed");
        }
      },
      close
    };
  }
};

// lib/types/diagram-render-adapter.js
import { existsSync as existsSync2 } from "node:fs";
import { fileURLToPath } from "node:url";
import { Worker } from "node:worker_threads";
var DEFAULT_TIMEOUT_MS = 15e3;
function failMessage(error) {
  if (error instanceof Error)
    return error.message;
  const text = String(error);
  return text.length > 0 ? text : "Unknown Mermaid error.";
}
function locateMermaidBundle() {
  const candidates = [
    new URL("../data/vendor/mermaid.min.js", import.meta.url),
    new URL("../../data/vendor/mermaid.min.js", import.meta.url),
    new URL("../../../data/vendor/mermaid.min.js", import.meta.url)
  ];
  for (const candidate of candidates) {
    if (existsSync2(candidate))
      return fileURLToPath(candidate);
  }
  throw new Error("Unable to locate the offline Mermaid bundle at data/vendor/mermaid.min.js.");
}
function locateWorker() {
  const candidates = [
    // Built host bundle: tsc emits the worker next to its host types.
    new URL("./types/diagram-render-worker.js", import.meta.url),
    // Direct source / Vitest execution.
    new URL("./diagram-render-worker.ts", import.meta.url),
    new URL("./diagram-render-worker.js", import.meta.url)
  ];
  for (const candidate of candidates) {
    if (existsSync2(candidate))
      return candidate;
  }
  throw new Error("Unable to locate the arch-model Mermaid worker.");
}
function abortedResult() {
  return { ok: false, stage: "render", error: "Diagram validation aborted." };
}
var DiagramRenderAdapter = class {
  worker;
  nextId = 0;
  pending = /* @__PURE__ */ new Map();
  terminations = /* @__PURE__ */ new Set();
  queue = Promise.resolve();
  disposed = false;
  defaultTimeoutMs;
  constructor(defaultTimeoutMs = DEFAULT_TIMEOUT_MS) {
    this.defaultTimeoutMs = defaultTimeoutMs;
  }
  /**
   * Validate one diagram. Calls are serialized; `signal` kills an active
   * worker, and `timeoutMs` terminates a hung render and returns a render
   * failure. Empty input is a parse-stage failure.
   */
  async check(source, options = {}) {
    if (this.disposed) {
      return { ok: false, stage: "render", error: "Diagram render adapter is disposed." };
    }
    const signal = options.signal;
    if (signal?.aborted)
      return abortedResult();
    const timeoutMs = options.timeoutMs ?? this.defaultTimeoutMs;
    let release;
    const output = new Promise((resolve6) => {
      release = resolve6;
    });
    this.queue = this.queue.then(async () => {
      if (this.disposed) {
        release({ ok: false, stage: "render", error: "Diagram render adapter is disposed." });
        return;
      }
      if (signal?.aborted) {
        release(abortedResult());
        return;
      }
      try {
        release(await this.runOnce(source, signal, timeoutMs));
      } catch (error) {
        release({ ok: false, stage: "render", error: failMessage(error) });
      }
    }).catch(() => {
    });
    return await output;
  }
  /**
   * Close the worker, pending calls, timers and listeners. Safe to call more
   * than once; a disposed adapter rejects new checks without spawning a worker.
   */
  async dispose() {
    this.disposed = true;
    for (const [id, pending] of [...this.pending]) {
      this.pending.delete(id);
      pending.finish({ ok: false, stage: "render", error: "Diagram render adapter disposed." });
    }
    const worker = this.worker;
    this.worker = void 0;
    if (worker !== void 0) {
      worker.removeAllListeners();
      this.trackTermination(worker.terminate());
    }
    await Promise.allSettled([...this.terminations]);
    await this.queue.catch(() => {
    });
  }
  runOnce(source, signal, timeoutMs) {
    const trimmed = source.trim();
    if (trimmed.length === 0) {
      return Promise.resolve({ ok: false, stage: "parse", error: "Diagram file is empty." });
    }
    let worker;
    try {
      worker = this.ensureWorker();
    } catch (error) {
      return Promise.resolve({ ok: false, stage: "render", error: failMessage(error) });
    }
    const id = ++this.nextId;
    return new Promise((resolve6) => {
      let settled = false;
      let timer;
      const finish = (result) => {
        if (settled)
          return;
        settled = true;
        if (timer !== void 0)
          clearTimeout(timer);
        signal?.removeEventListener("abort", onAbort);
        this.pending.delete(id);
        if (![...this.pending.values()].some((item) => item.worker === worker)) {
          worker.unref();
        }
        resolve6(result);
      };
      const onAbort = () => {
        finish(abortedResult());
        this.terminateWorker(worker);
      };
      timer = setTimeout(() => {
        finish({
          ok: false,
          stage: "render",
          error: `Diagram validation timed out after ${timeoutMs} ms.`
        });
        this.terminateWorker(worker);
      }, Math.max(1, timeoutMs));
      if (signal?.aborted) {
        onAbort();
        return;
      }
      signal?.addEventListener("abort", onAbort, { once: true });
      this.pending.set(id, { finish, worker });
      worker.ref();
      try {
        worker.postMessage({ id, source: trimmed });
      } catch (error) {
        finish({ ok: false, stage: "render", error: failMessage(error) });
      }
    });
  }
  ensureWorker() {
    if (this.worker !== void 0)
      return this.worker;
    const worker = new Worker(locateWorker(), {
      execArgv: [],
      env: {
        ...process.env,
        ARCH_MERMAID_BUNDLE: locateMermaidBundle()
      }
    });
    worker.unref();
    worker.on("message", (message) => {
      const pending = this.pending.get(message.id);
      if (pending === void 0)
        return;
      if (message.ok) {
        pending.finish({ ok: true });
      } else {
        pending.finish({
          ok: false,
          stage: message.stage === "parse" ? "parse" : "render",
          error: message.error ?? "Unknown Mermaid error."
        });
      }
    });
    worker.on("error", (error) => {
      this.failWorker(worker, failMessage(error));
    });
    worker.on("exit", (code) => {
      if (this.worker === worker) {
        this.failWorker(worker, `Mermaid worker exited with code ${code}.`);
      }
    });
    this.worker = worker;
    return worker;
  }
  failWorker(worker, message) {
    if (this.worker === worker)
      this.worker = void 0;
    worker.removeAllListeners();
    for (const pending of [...this.pending.values()]) {
      if (pending.worker !== worker)
        continue;
      pending.finish({ ok: false, stage: "render", error: message });
    }
    this.trackTermination(worker.terminate());
  }
  terminateWorker(worker) {
    if (this.worker === worker)
      this.worker = void 0;
    worker.removeAllListeners();
    this.trackTermination(worker.terminate());
  }
  trackTermination(termination) {
    const settled = termination.then(() => {
    }, () => {
    }).finally(() => {
      this.terminations.delete(settled);
    });
    this.terminations.add(settled);
  }
};

// lib/types/diagram-validation.js
function normalizeScopeEntry(raw) {
  const trimmed = raw.trim();
  if (trimmed.length === 0)
    throw new ArchPathError("Validation scope path must not be empty.");
  let normalized = trimmed.replaceAll("\\", "/");
  if (normalized.startsWith("./"))
    normalized = normalized.slice(2);
  if (normalized === ".arch" || normalized.startsWith(".arch/")) {
    const rest = normalized.slice(".arch".length + (normalized === ".arch" ? 0 : 1));
    if (rest.replace(/\/+$/g, "").length === 0)
      return "";
    normalized = rest;
  }
  normalized = normalized.replace(/\/+$/g, "");
  if (normalized.length === 0 || normalized.startsWith("/") || /^[A-Za-z]:\//.test(normalized) || normalized.split("/").some((segment) => segment === "." || segment === "..")) {
    throw new ArchPathError(`Validation scope path escapes .arch/: ${JSON.stringify(raw)}`);
  }
  if (normalized.toLowerCase().endsWith(".mmd")) {
    return normalizeArchRelativePath(normalized);
  }
  return normalized;
}
function buildReport(scope, scanned, failures) {
  const summary = {
    scanned,
    passed: scanned - failures.length,
    failed: failures.length
  };
  if (scanned === 0) {
    return {
      ok: true,
      passed: false,
      allPassed: false,
      status: "empty",
      scope,
      failures: [],
      summary,
      text: scope.length === 0 ? "\u672A\u627E\u5230\u53EF\u6821\u9A8C\u56FE\u8C31\uFF1A`.arch/` \u4E0B\u6CA1\u6709 `.mmd` \u6587\u4EF6\u3002\u4EFB\u4F55\u540E\u7EED\u67B6\u6784\u56FE\u66F4\u6539\u540E\u4ECD\u987B\u8C03\u7528 arch_diagram_check \u6821\u9A8C\u3002" : `\u672A\u627E\u5230\u53EF\u6821\u9A8C\u56FE\u8C31\uFF1A\u8303\u56F4 ${scope.join(", ")} \u4E0B\u6CA1\u6709 \`.mmd\` \u6587\u4EF6\u3002\u4EFB\u4F55\u540E\u7EED\u67B6\u6784\u56FE\u66F4\u6539\u540E\u4ECD\u987B\u8C03\u7528 arch_diagram_check \u6821\u9A8C\u3002`
    };
  }
  if (failures.length === 0) {
    return {
      ok: true,
      passed: true,
      allPassed: true,
      status: "passed",
      scope,
      failures: [],
      summary,
      text: `\u67B6\u6784\u56FE\u6821\u9A8C\u5168\u90E8\u901A\u8FC7\uFF1A\u626B\u63CF ${summary.scanned} \u5F20\uFF0C\u901A\u8FC7 ${summary.passed} \u5F20\uFF0C\u5931\u8D25 0 \u5F20\u3002\u4EFB\u4F55\u540E\u7EED\u67B6\u6784\u56FE\u66F4\u6539\u540E\u4ECD\u987B\u518D\u6B21\u8C03\u7528 arch_diagram_check \u6821\u9A8C\u3002`
    };
  }
  const lines = failures.map((failure) => `- ${failure.path} [${failure.stage}] ${failure.error}`);
  return {
    ok: false,
    passed: false,
    allPassed: false,
    status: "failed",
    scope,
    failures,
    summary,
    text: `\u67B6\u6784\u56FE\u6821\u9A8C\u5931\u8D25\uFF1A\u626B\u63CF ${summary.scanned} \u5F20\uFF0C\u901A\u8FC7 ${summary.passed} \u5F20\uFF0C\u5931\u8D25 ${summary.failed} \u5F20\u3002
${lines.join("\n")}
\u8BF7\u4FEE\u590D\u4E0A\u8FF0\u56FE\u8C31\u540E\u518D\u6B21\u8C03\u7528 arch_diagram_check \u590D\u9A8C\u3002`
  };
}
var DiagramValidation = class {
  workspace;
  renderer;
  constructor(workspace, renderer = new DiagramRenderAdapter()) {
    this.workspace = workspace;
    this.renderer = renderer;
  }
  /** Close the renderer worker and all pending work owned by this service. */
  async dispose() {
    await this.renderer.dispose();
  }
  /**
   * Validate the selected diagrams. `scope` accepts diagram or directory paths
   * relative to `.arch/` (optionally prefixed with `.arch/`). With no scope,
   * all `.arch/**\/*.mmd` files are scanned. Every failure is collected before
   * returning; this method never writes diagrams.
   */
  async validate(target, scope, signal) {
    const workspaceRoot = await this.workspace.resolveWorkspaceRoot(target, signal);
    if (workspaceRoot === void 0) {
      throw new ArchNoWorkspaceError();
    }
    const { rootDir } = await this.workspace.resolveTreeRoot(workspaceRoot);
    const requested = typeof scope === "string" ? [scope] : scope === void 0 ? [] : [...scope];
    const normalizedRequested = requested.map(normalizeScopeEntry);
    const wholeWorkspace = normalizedRequested.length === 0 || normalizedRequested.some((entry) => entry.length === 0);
    const normalizedScope = wholeWorkspace ? [] : normalizedRequested;
    const allFiles = await this.workspace.listFiles(rootDir);
    const selected = normalizedScope.length === 0 ? allFiles : allFiles.filter((file) => normalizedScope.some((entry) => file === entry || (entry.endsWith(".mmd") ? false : file.startsWith(`${entry}/`))));
    const unique = [...new Set(selected)].sort((a, b) => a.localeCompare(b));
    const failures = [];
    for (const path of unique) {
      if (signal?.aborted)
        throw new Error("arch_diagram_check aborted.");
      const source = await this.workspace.read(rootDir, path);
      const result = await this.renderer.check(source, signal === void 0 ? {} : { signal });
      if (signal?.aborted)
        throw new Error("arch_diagram_check aborted.");
      if (!result.ok) {
        failures.push({ path, stage: result.stage, error: result.error });
      }
    }
    return buildReport(normalizedScope, unique.length, failures);
  }
};

// lib/types/service.js
var ArchModelService = class extends Service {
  workspaceStore;
  proposalOverlay;
  proposalLifecycle;
  /** Read-only query/projection boundary shared with the wire adapter. */
  viewQuery;
  /** Review annotation ledger shared with the query and wire adapters. */
  reviewLedger;
  /** Live selection stream over the shared workspace watcher. */
  viewStream;
  /** Read-only validation of `.arch/**\/*.mmd` diagrams (parse then render). */
  diagramValidation;
  constructor(ctx, options) {
    super(ctx, "archModel");
    this.workspaceStore = new WorkspaceStore(ctx, options);
    const reviewRef = {};
    this.proposalOverlay = new ProposalOverlay(this.workspaceStore, {
      countOpen: (mermaid) => {
        if (reviewRef.ledger === void 0) {
          throw new Error("ReviewLedger is not initialized for proposal summaries.");
        }
        return reviewRef.ledger.countOpen(mermaid);
      }
    });
    this.reviewLedger = new ReviewLedger(this.workspaceStore, this.proposalOverlay);
    reviewRef.ledger = this.reviewLedger;
    this.proposalLifecycle = new ProposalLifecycle(this.proposalOverlay);
    this.viewQuery = new ViewQuery(this.workspaceStore, this.proposalOverlay, this.reviewLedger);
    this.viewStream = new ViewStream(this.workspaceStore, this.viewQuery);
    this.diagramValidation = new DiagramValidation(this.workspaceStore);
  }
  [Service.init]() {
    this.ctx.effect(() => () => {
      this.workspaceStore.dispose();
      void this.diagramValidation.dispose();
    });
  }
  /**
   * Read the full `.arch/` directory tree for a workspace, using its auto-discovered target root.
   * When `proposalId` is provided, overlays the sparse `.arch/.evolve/<proposalId>/` sandbox
   * onto current `.arch/` so the board can switch domains live between `现状 M` and `M*`.
   */
  async getTree(target, proposalId, signal) {
    return await this.viewQuery.getTree(target, proposalId, signal);
  }
  /**
   * Read one `.mmd` diagram under the auto-discovered `.arch/` (or overlaid from an evolution proposal).
   */
  async readDiagram(target, relativePath, proposalId, signal) {
    return await this.viewQuery.readDiagram(target, relativePath, proposalId, signal);
  }
  /** Append one `%% @review` annotation line to an existing `.mmd` diagram without altering diagram body. */
  async addAnnotation(target, relativePath, input, proposalId, signal) {
    return await this.reviewLedger.addAnnotation(target, relativePath, input, proposalId, signal);
  }
  /** Append a threaded `%% @reply` line under an existing `%% @review` annotation. */
  async replyAnnotation(target, relativePath, annotationId, input, proposalId, signal) {
    return await this.reviewLedger.replyAnnotation(target, relativePath, annotationId, input, proposalId, signal);
  }
  /** Update `status` (`open` | `resolved`) on a single `%% @review` line in-place. */
  async setAnnotationStatus(target, relativePath, annotationId, status, proposalId, signal) {
    return await this.reviewLedger.setAnnotationStatus(target, relativePath, annotationId, status, proposalId, signal);
  }
  /** Delete one `%% @review` annotation line (and all its replies) from an existing `.mmd` diagram. */
  async deleteAnnotation(target, relativePath, annotationId, proposalId, signal) {
    return await this.reviewLedger.deleteAnnotation(target, relativePath, annotationId, proposalId, signal);
  }
  /** Remove all `status=resolved` `%% @review` lines (and their replies) from an existing `.mmd` diagram. */
  async clearResolvedAnnotations(target, relativePath, proposalId, signal) {
    return await this.reviewLedger.clearResolvedAnnotations(target, relativePath, proposalId, signal);
  }
  /** Update a human `E_edge` adjudication verdict (`keep` | `cut` | `discuss` | `pending`) in `proposal.yml`. */
  async setEdgeVerdict(target, proposalId, edgeId, verdict, signal) {
    const normalizedTarget = typeof target === "string" ? { workspaceRoot: target } : target;
    return await this.proposalLifecycle.setEdgeVerdict(normalizedTarget, proposalId, edgeId, verdict, signal);
  }
  /**
   * Lock a candidate evolution proposal as the approved target (`status: 'approved'`)
   * without overwriting formal `.arch/` or deleting existing `%% @review` annotations.
   */
  async approveProposal(target, proposalId, signal) {
    const normalizedTarget = typeof target === "string" ? { workspaceRoot: target } : target;
    return await this.proposalLifecycle.approveProposal(normalizedTarget, proposalId, signal);
  }
  /** Discard one candidate proposal, or clear the entire `.arch/.evolve/` sandbox when `proposalId` is omitted. */
  async discardProposal(target, proposalId, signal) {
    const normalizedTarget = typeof target === "string" ? { workspaceRoot: target } : target;
    await this.proposalLifecycle.discardProposal(normalizedTarget, proposalId, signal);
  }
  /** Resolve a target workspace or session to its unique workspace root. */
  async resolveWorkspaceRoot(target, signal) {
    return await this.workspaceStore.resolveWorkspaceRoot(target, signal);
  }
  /**
   * Validate `.arch/**\/*.mmd` diagrams without modifying them. Runs parse
   * then render for every selected diagram and returns every failure at once.
   */
  async checkDiagrams(target, scope, signal) {
    const normalizedTarget = typeof target === "string" ? { workspaceRoot: target } : target;
    return await this.diagramValidation.validate(normalizedTarget, scope, signal);
  }
};

// lib/types/diagram-check-tool.js
var ARCH_DIAGRAM_CHECK_TOOL_NAME = "arch_diagram_check";
function renderToolText(_args, value) {
  return [{
    type: "text",
    text: typeof value === "object" && value !== null && typeof value.text === "string" ? value.text : JSON.stringify(value)
  }];
}
function stringArg(args, key) {
  const value = args[key];
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : void 0;
}
function scopeArg(args) {
  const single = stringArg(args, "path") ?? stringArg(args, "scope");
  if (single !== void 0)
    return [single];
  const paths = args["paths"];
  if (Array.isArray(paths)) {
    const values = paths.filter((item) => typeof item === "string" && item.trim().length > 0);
    if (values.length > 0)
      return values.map((item) => item.trim());
  }
  return void 0;
}
function targetArg(args, exec) {
  const workspaceRoot = stringArg(args, "workspaceRoot");
  if (workspaceRoot !== void 0)
    return { workspaceRoot };
  const sessionId = exec?.agent?.session?.id;
  if (typeof sessionId === "string" && sessionId.trim().length > 0)
    return { sessionId: sessionId.trim() };
  if (typeof exec?.cwd === "string" && exec.cwd.trim().length > 0)
    return { workspaceRoot: exec.cwd };
  return {};
}
function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}
function createArchDiagramCheckTool(validation, getService) {
  return {
    name: ARCH_DIAGRAM_CHECK_TOOL_NAME,
    description: [
      "\u5F3A\u5236\u6821\u9A8C `.arch/**/*.mmd` \u67B6\u6784\u56FE\uFF08\u53EA\u8BFB\uFF09\u3002\u4EFB\u4F55\u67B6\u6784\u56FE\u65B0\u589E\u3001\u4FEE\u6539\u3001\u5220\u9664\u540E\u90FD\u5FC5\u987B\u8C03\u7528 arch_diagram_check\uFF1B",
      "\u9010\u56FE\u5148\u6267\u884C Mermaid \u89E3\u6790\u6821\u9A8C\uFF0C\u518D\u6267\u884C\u6E32\u67D3\u6821\u9A8C\uFF0C\u4E00\u6B21\u6536\u96C6\u5E76\u62A5\u544A\u5168\u90E8\u5931\u8D25\u9879\u3002",
      "\u5931\u8D25\u540E\u5FC5\u987B\u7531 AI \u6309\u62A5\u544A\u4FEE\u590D\u56FE\u8C31\u5E76\u518D\u6B21\u8C03\u7528\u672C\u5DE5\u5177\u590D\u9A8C\uFF1B\u4E0D\u5F97\u7528\u5176\u5B83\u68C0\u67E5\u6216\u8089\u773C\u68C0\u67E5\u66FF\u4EE3\u3002",
      "\u53EF\u9009 path/scope/paths \u53C2\u6570\u9650\u5B9A\u5230\u67D0\u4E2A `.mmd` \u6587\u4EF6\u6216\u76EE\u5F55\uFF08\u76F8\u5BF9 `.arch/`\uFF09\uFF0C\u9ED8\u8BA4\u626B\u63CF\u5168\u90E8 `.arch/**/*.mmd`\u3002"
    ].join(""),
    parameters: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "\u53EF\u9009\uFF1A\u5355\u4E2A `.mmd` \u6587\u4EF6\u6216\u76EE\u5F55\uFF0C\u76F8\u5BF9 `.arch/`\uFF08\u4E5F\u53EF\u5E26 `.arch/` \u524D\u7F00\uFF09\u3002"
        },
        scope: {
          type: "string",
          description: "\u53EF\u9009\uFF1A\u6821\u9A8C\u8303\u56F4\uFF0C\u540C path\uFF0C\u5355\u4E2A\u6587\u4EF6\u6216\u76EE\u5F55\u3002"
        },
        paths: {
          type: "array",
          items: { type: "string" },
          description: "\u53EF\u9009\uFF1A\u591A\u4E2A `.mmd` \u6587\u4EF6\u6216\u76EE\u5F55\u8303\u56F4\u3002"
        },
        workspaceRoot: {
          type: "string",
          description: "\u53EF\u9009\uFF1A\u5DE5\u4F5C\u533A\u6839\u76EE\u5F55\uFF1B\u5BBF\u4E3B\u8C03\u7528\u901A\u5E38\u7531\u4F1A\u8BDD\u81EA\u52A8\u89E3\u6790\uFF0C\u65E0\u9700\u4F20\u5165\u3002"
        }
      },
      additionalProperties: false
    },
    output: {
      schema: { type: "object", additionalProperties: true },
      render: renderToolText
    },
    // The renderer owns a serialized worker; concurrent calls are intentionally
    // not declared safe and are queued/terminated independently.
    isConcurrencySafe: () => false,
    timeoutMs: 6e4,
    execute: async (args, exec) => {
      const service = getService?.() ?? validation;
      try {
        return await service.validate(targetArg(args, exec), scopeArg(args), exec?.signal);
      } catch (error) {
        const message = errorText(error);
        const report = {
          ok: false,
          passed: false,
          allPassed: false,
          status: "error",
          scope: scopeArg(args) ?? [],
          failures: [],
          summary: { scanned: 0, passed: 0, failed: 0 },
          text: `\u67B6\u6784\u56FE\u6821\u9A8C\u65E0\u6CD5\u6267\u884C\uFF1A${message}`
        };
        return report;
      }
    }
  };
}
function registerArchDiagramCheckTool(tools, validation, getService) {
  return tools.register(createArchDiagramCheckTool(validation, getService));
}

// lib/types/wire/schema.js
import { z } from "zod";
var workspaceTargetSchema = z.object({
  sessionId: z.string().min(1).optional(),
  workspaceRoot: z.string().min(1).optional()
}).refine((v) => v.sessionId !== void 0 || v.workspaceRoot !== void 0, { message: "Either sessionId or workspaceRoot is required." });
var proposalSelectionSchema = z.object({
  proposalId: z.string().min(1).max(64).optional()
});
var targetSchema = workspaceTargetSchema.and(proposalSelectionSchema);
var getTreePayloadSchema = targetSchema;
var getDiagramPayloadSchema = targetSchema.and(z.object({
  path: z.string().min(1)
}));
var annotationKindSchema = z.enum([
  "proposal",
  "impl",
  "question",
  "design",
  "commonality",
  "accidental",
  "drift"
]);
var annotationStatusSchema = z.enum(["open", "resolved"]);
var edgeVerdictSchema = z.enum(["pending", "keep", "cut", "discuss"]);
var addAnnotationPayloadSchema = targetSchema.and(z.object({
  path: z.string().min(1),
  author: z.string().min(1).max(64).optional(),
  kind: annotationKindSchema,
  targets: z.array(z.string().min(1).max(128)).min(1).max(32),
  message: z.string().min(1).max(2e3)
}));
var replyAnnotationPayloadSchema = targetSchema.and(z.object({
  path: z.string().min(1),
  id: z.string().min(1).max(64),
  author: z.string().min(1).max(64).optional(),
  message: z.string().min(1).max(2e3)
}));
var setAnnotationStatusPayloadSchema = targetSchema.and(z.object({
  path: z.string().min(1),
  id: z.string().min(1).max(64),
  status: annotationStatusSchema
}));
var deleteAnnotationPayloadSchema = targetSchema.and(z.object({
  path: z.string().min(1),
  id: z.string().min(1).max(64)
}));
var clearResolvedAnnotationsPayloadSchema = targetSchema.and(z.object({
  path: z.string().min(1)
}));
var setEdgeVerdictPayloadSchema = workspaceTargetSchema.and(z.object({
  proposalId: z.string().min(1).max(64),
  edgeId: z.string().min(1).max(64),
  verdict: edgeVerdictSchema
}));
var approveProposalPayloadSchema = workspaceTargetSchema.and(z.object({
  proposalId: z.string().min(1).max(64)
}));
var discardProposalPayloadSchema = targetSchema;
var transcribeAudioPayloadSchema = z.object({
  audioBase64: z.string().min(1),
  mimeType: z.string().min(1).max(128).optional(),
  language: z.string().min(1).max(32).optional(),
  prompt: z.string().max(1e3).optional(),
  providerMode: z.enum(["auto", "host", "custom"]).optional(),
  customEndpoint: z.string().max(1024).optional(),
  customApiKey: z.string().max(512).optional(),
  customModel: z.string().max(128).optional()
});

// lib/types/request-boundary.js
function defineEndpoint(schema, unexpectedFailure, execute) {
  return {
    schema,
    unexpectedFailure,
    execute: async (operations, data, signal, query, review, proposal) => await execute(operations, data, signal, query, review, proposal)
  };
}
function targetOf(data) {
  return {
    ...data.sessionId !== void 0 ? { sessionId: data.sessionId } : {},
    ...data.workspaceRoot !== void 0 ? { workspaceRoot: data.workspaceRoot } : {}
  };
}
var RPC_ENDPOINTS = /* @__PURE__ */ new Map([
  ["getTree", defineEndpoint(getTreePayloadSchema, "read-failed", async (operations, data, signal, query) => await (query ?? operations).getTree(targetOf(data), data.proposalId, signal))],
  ["getDiagram", defineEndpoint(getDiagramPayloadSchema, "read-failed", async (operations, data, signal, query) => await (query ?? operations).readDiagram(targetOf(data), data.path, data.proposalId, signal))],
  ["addAnnotation", defineEndpoint(addAnnotationPayloadSchema, "bad-request", async (operations, data, signal, _query, review) => await (review ?? operations).addAnnotation(targetOf(data), data.path, {
    ...data.author !== void 0 ? { author: data.author } : {},
    kind: data.kind,
    targets: data.targets,
    message: data.message
  }, data.proposalId, signal))],
  ["replyAnnotation", defineEndpoint(replyAnnotationPayloadSchema, "bad-request", async (operations, data, signal, _query, review) => await (review ?? operations).replyAnnotation(targetOf(data), data.path, data.id, {
    ...data.author !== void 0 ? { author: data.author } : {},
    message: data.message
  }, data.proposalId, signal))],
  ["setAnnotationStatus", defineEndpoint(setAnnotationStatusPayloadSchema, "read-failed", async (operations, data, signal, _query, review) => await (review ?? operations).setAnnotationStatus(targetOf(data), data.path, data.id, data.status, data.proposalId, signal))],
  ["deleteAnnotation", defineEndpoint(deleteAnnotationPayloadSchema, "read-failed", async (operations, data, signal, _query, review) => await (review ?? operations).deleteAnnotation(targetOf(data), data.path, data.id, data.proposalId, signal))],
  ["clearResolvedAnnotations", defineEndpoint(clearResolvedAnnotationsPayloadSchema, "read-failed", async (operations, data, signal, _query, review) => await (review ?? operations).clearResolvedAnnotations(targetOf(data), data.path, data.proposalId, signal))],
  ["setEdgeVerdict", defineEndpoint(setEdgeVerdictPayloadSchema, "bad-request", async (operations, data, signal, _query, _review, proposal) => await (proposal ?? operations).setEdgeVerdict(targetOf(data), data.proposalId, data.edgeId, data.verdict, signal))],
  ["approveProposal", defineEndpoint(approveProposalPayloadSchema, "read-failed", async (operations, data, signal, _query, _review, proposal) => await (proposal ?? operations).approveProposal(targetOf(data), data.proposalId, signal))],
  ["discardProposal", defineEndpoint(discardProposalPayloadSchema, "read-failed", async (operations, data, signal, _query, _review, proposal) => {
    await (proposal ?? operations).discardProposal(targetOf(data), data.proposalId, signal);
    return { discarded: true };
  })]
]);
function ok(value) {
  return { ok: true, value };
}
function fail(code, message, details = {}) {
  return { ok: false, error: { code, message, details: { ...details } } };
}
function messageOf(err) {
  return err instanceof Error ? err.message : String(err);
}
function isNamedError(err, Ctor, name2) {
  return err instanceof Ctor || err instanceof Error && err.name === name2;
}
function mapBoundaryFailure(err, unexpectedFailure) {
  if (isNamedError(err, ArchPathError, "ArchPathError"))
    return fail("invalid-path", err.message);
  if (isNamedError(err, ArchNotFoundError, "ArchNotFoundError"))
    return fail("not-found", err.message);
  if (isNamedError(err, ArchAmbiguityError, "ArchAmbiguityError")) {
    const candidates = err.candidates;
    return fail("ambiguous", err.message, candidates !== void 0 ? { candidates } : {});
  }
  if (isNamedError(err, ArchNoWorkspaceError, "ArchNoWorkspaceError")) {
    return fail("no-workspace", err.message);
  }
  if (unexpectedFailure === "bad-request") {
    return fail("bad-request", messageOf(err));
  }
  return fail("read-failed", messageOf(err));
}
var RequestBoundary = class {
  operations;
  query;
  review;
  proposal;
  constructor(operations, query, review, proposal) {
    this.operations = operations;
    this.query = query;
    this.review = review;
    this.proposal = proposal;
  }
  async dispatch(endpoint, payload, signal) {
    const spec = RPC_ENDPOINTS.get(endpoint);
    if (spec === void 0) {
      return fail("not-found", `Unknown arch-model endpoint: ${endpoint}`);
    }
    const parsed = spec.schema.safeParse(payload);
    if (!parsed.success) {
      return fail("bad-request", parsed.error.issues.map((issue) => issue.message).join("; "));
    }
    try {
      return ok(await spec.execute(this.operations, parsed.data, signal, this.query, this.review, this.proposal));
    } catch (err) {
      return mapBoundaryFailure(err, spec.unexpectedFailure);
    }
  }
};

// lib/types/index.js
var name = "arch-model";
function archModelOf(ctx) {
  return ctx.get("archModel");
}
function apply(ctx) {
  ctx.plugin(ArchModelService);
  ctx.inject(["tools"], (child) => {
    const tools = child.tools;
    const getService = () => archModelOf(ctx)?.diagramValidation;
    const dispose = registerArchDiagramCheckTool(tools, {
      validate: async (target, scope, signal) => {
        const service = getService();
        if (service === void 0)
          throw new Error("ArchModelService is not initialized.");
        return await service.validate(target, scope, signal);
      }
    }, getService);
    child.effect(() => () => {
      dispose();
    });
  });
}
export {
  ARCH_DIAGRAM_CHECK_TOOL_NAME,
  ARCH_DIR_NAME,
  ArchAmbiguityError,
  ArchModelService,
  ArchNoWorkspaceError,
  ArchNotFoundError,
  ArchPathError,
  DiagramRenderAdapter,
  DiagramValidation,
  EVOLVE_DIR_NAME,
  ProposalLifecycle,
  ProposalLifecycleError,
  ProposalMetadataError,
  ProposalOverlay,
  RequestBoundary,
  ReviewLedger,
  ViewQuery,
  ViewStream,
  WorkspaceStore,
  apply,
  buildArchTreeNodes,
  createArchDiagramCheckTool,
  inferDiagramKind,
  name,
  normalizeProposalId,
  registerArchDiagramCheckTool
};
//# sourceMappingURL=index.js.map
