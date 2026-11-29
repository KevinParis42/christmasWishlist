import { glob, readFile } from 'node:fs/promises';

import ts from 'typescript';

const SOURCE_PATTERNS = ['src/**/*.{ts,tsx}', '*.{ts,mts}', 'scripts/**/*.mts'];
const IGNORED_PATTERNS = ['next-env.d.ts', 'src/backend/db/migrations/**'];

function getCommentLines(path: string, text: string) {
  const sourceFile = ts.createSourceFile(
    path,
    text,
    ts.ScriptTarget.Latest,
    true,
    path.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  );
  const getCommentPositions = (node: ts.Node): number[] => [
    ...(ts.getLeadingCommentRanges(text, node.pos) ?? []).map(
      (range) => range.pos
    ),
    ...(ts.getTrailingCommentRanges(text, node.end) ?? []).map(
      (range) => range.pos
    ),
    ...node.getChildren(sourceFile).flatMap(getCommentPositions),
  ];
  return [...new Set(getCommentPositions(sourceFile))].map(
    (position) => sourceFile.getLineAndCharacterOfPosition(position).line + 1
  );
}

const paths = await Array.fromAsync(
  glob(SOURCE_PATTERNS, { exclude: IGNORED_PATTERNS })
);
const commentLocations = (
  await Promise.all(
    paths.map(async (path) =>
      getCommentLines(path, await readFile(path, 'utf8')).map(
        (line) => `${path}:${line}`
      )
    )
  )
)
  .flat()
  .toSorted();

if (commentLocations.length > 0) {
  process.stderr.write(
    `Comments are not allowed (see CLAUDE.md, "Comments"):\n${commentLocations.join('\n')}\n`
  );
  process.exit(1);
}
