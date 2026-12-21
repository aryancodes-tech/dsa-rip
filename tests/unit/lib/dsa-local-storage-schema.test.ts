import { describe, expect, it } from "vitest";
import {
  GRAPH_BFS_DFS_SUBSTEP_NO,
  GRAPH_STEP_NO,
  NUMBER_OF_ISLANDS_INDEX_BEFORE_MOVE,
} from "@/constants/sheet-graph";
import {
  DSA_LS_SCHEMA_VERSION,
  DSA_LS_SCHEMA_VERSION_BEFORE_ISLANDS_MOVE,
  decodeNotesMap,
  decodeProblemIdSet,
  encodeNotesMap,
  encodeProblemIdSet,
  notesStoredAsLegacyObject,
  problemSetStoredAsLegacyFlatIds,
  tripleFromProblemId,
} from "@/lib/dsa-local-storage-schema";
import { ALL_PROBLEMS } from "@/data/sheet";

const sample = ALL_PROBLEMS[0];

describe("dsa-local-storage-schema", () => {
  it("round-trips compact problem id sets", () => {
    const encoded = encodeProblemIdSet([sample.id]);
    const parsed: unknown = JSON.parse(encoded);
    expect(Array.isArray(parsed) && parsed[0] === DSA_LS_SCHEMA_VERSION).toBe(true);
    expect(decodeProblemIdSet(encoded)).toEqual(new Set([sample.id]));
  });

  it("decodes legacy flat problem-id arrays", () => {
    const legacy = JSON.stringify([sample.id]);
    expect(problemSetStoredAsLegacyFlatIds(legacy)).toBe(true);
    expect(decodeProblemIdSet(legacy)).toEqual(new Set([sample.id]));
  });

  it("round-trips compact notes and reads legacy objects", () => {
    const compact = encodeNotesMap({ [sample.id]: "two pointers" });
    expect(decodeNotesMap(compact)).toEqual({ [sample.id]: "two pointers" });

    const legacy = JSON.stringify({ [sample.id]: "kadane" });
    expect(notesStoredAsLegacyObject(legacy)).toBe(true);
    expect(decodeNotesMap(legacy)).toEqual({ [sample.id]: "kadane" });
  });

  it("parses step/sub-step/index from problem ids", () => {
    const triple = tripleFromProblemId(sample.id);
    expect(triple).toEqual([sample.stepNo, sample.subStepNo, 0]);
  });

  it("places Number of islands directly under Number of provinces", () => {
    const graphBfs = ALL_PROBLEMS.filter(
      (problem) => problem.stepNo === GRAPH_STEP_NO && problem.subStepNo === GRAPH_BFS_DFS_SUBSTEP_NO,
    );
    expect(graphBfs[0]?.title).toBe("Number of provinces (leetcode)");
    expect(graphBfs[1]?.title).toBe("Number of islands");
    expect(graphBfs.filter((problem) => problem.title === "Number of islands")).toHaveLength(1);
  });

  it("keeps saved graph progress on the same problems after the islands move", () => {
    const graphBfs = ALL_PROBLEMS.filter(
      (problem) => problem.stepNo === GRAPH_STEP_NO && problem.subStepNo === GRAPH_BFS_DFS_SUBSTEP_NO,
    );
    const provinces = graphBfs[0];
    const islands = graphBfs[1];
    const rotten = graphBfs.find((problem) => problem.title === "Rotten Oranges");
    expect(rotten).toBeDefined();

    const stored = JSON.stringify([
      DSA_LS_SCHEMA_VERSION_BEFORE_ISLANDS_MOVE,
      [
        [GRAPH_STEP_NO, GRAPH_BFS_DFS_SUBSTEP_NO, 0],
        [GRAPH_STEP_NO, GRAPH_BFS_DFS_SUBSTEP_NO, 1],
        [GRAPH_STEP_NO, GRAPH_BFS_DFS_SUBSTEP_NO, NUMBER_OF_ISLANDS_INDEX_BEFORE_MOVE],
      ],
    ]);
    expect(decodeProblemIdSet(stored)).toEqual(new Set([provinces.id, rotten!.id, islands.id]));

    const encoded = encodeProblemIdSet([islands.id]);
    expect(decodeProblemIdSet(encoded)).toEqual(new Set([islands.id]));
    expect(JSON.parse(encoded)).toEqual([
      DSA_LS_SCHEMA_VERSION,
      [[GRAPH_STEP_NO, GRAPH_BFS_DFS_SUBSTEP_NO, 1]],
    ]);
  });
});
