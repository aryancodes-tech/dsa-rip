import { describe, expect, it } from "vitest";
import DSA_SHEET from "@/data/dataSheet";
import { ALL_PROBLEMS } from "@/data/sheet";

function rawLink(value: string | null | undefined): string | null {
  if (typeof value !== "string" || value.length === 0) return null;
  return value;
}

describe("sheet links", () => {
  it("reads YouTube, article, and TUF URLs from dataSheet rows", () => {
    const rawProblems = DSA_SHEET.flatMap((step) =>
      step.subSteps.flatMap((sub) => sub.problems),
    );
    expect(rawProblems).toHaveLength(ALL_PROBLEMS.length);

    for (let i = 0; i < rawProblems.length; i += 1) {
      const raw = rawProblems[i];
      const problem = ALL_PROBLEMS[i];
      expect(problem?.title).toBe(raw?.title);
      expect(problem?.youtubeLink).toBe(rawLink(raw?.youtubeLink));
      expect(problem?.articleLink).toBe(rawLink(raw?.articleLink));
      expect(problem?.tufLink).toBe(rawLink(raw?.tufLink));
    }
  });

  it("keeps YouTube explainers on graph BFS rows", () => {
    const provinces = ALL_PROBLEMS.find((p) => p.title === "Number of provinces (leetcode)");
    expect(provinces?.youtubeLink).toBe("https://youtu.be/ACzkVtewUYA");
    const cycleBfs = ALL_PROBLEMS.find(
      (p) => p.title === "Cycle Detection in Undirected Graph (BFS)",
    );
    expect(cycleBfs?.youtubeLink).toBe("https://youtu.be/BPlrALf1LDU?si=FZ5aJPvw27mo2vFT");
    const matrix = ALL_PROBLEMS.find((p) => p.title === "0/1 Matrix (BFS)");
    expect(matrix?.youtubeLink).toBe("https://youtu.be/edXdVwkYHF8?si=8cT5p2X3ZpjQdY4p");
  });

  it("resolves article URLs onto sheet titles that differ from the live sheet wording", () => {
    const matrix = ALL_PROBLEMS.find((p) => p.title === "Set Matrix Zeros");
    expect(matrix?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/set-matrix-zeroes",
    );
    const hashing = ALL_PROBLEMS.find((p) => p.title === "Hashing Theory");
    expect(hashing?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/hashing-data-structures",
    );
  });

  it("fills leftover sheet titles from TUF sitemap slugs", () => {
    const morris = ALL_PROBLEMS.find(
      (p) => p.title === "Morris Preorder Traversal of a Binary Tree",
    );
    expect(morris?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/morris-preorder-traversal",
    );
    const merge = ALL_PROBLEMS.find((p) => p.title === "Merge Overlapping Subintervals");
    expect(merge?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/merge-overlapping-intervals",
    );
    const kruskal = ALL_PROBLEMS.find((p) => p.title === "Kruskal's Algorithm");
    expect(kruskal?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/kruskals-algorithm-minimum-spanning-tree",
    );
    const floorCeil = ALL_PROBLEMS.find((p) => p.title === "Floor/Ceil in Sorted Array");
    expect(floorCeil?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/find-ceil-in-a-sorted-array",
    );
  });

  it("resolves articles for newly added TUF rows", () => {
    const fundamentals = ALL_PROBLEMS.find((p) => p.title === "Breaking The Myth");
    expect(fundamentals?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/breaking-the-myth-dsa-is-language-independent",
    );
    const pascal = ALL_PROBLEMS.find((p) => p.title === "Pascal's Triangle II");
    expect(pascal?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/pascal-triangle-ii",
    );
    const merge = ALL_PROBLEMS.find((p) => p.title === "Merge two Sorted Lists");
    expect(merge?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/merge-two-sorted-linked-lists",
    );
    const heapsTheory = ALL_PROBLEMS.find((p) => p.title === "Heaps (Theory Video)");
    expect(heapsTheory?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/introduction-to-heap",
    );
    const sortedI = ALL_PROBLEMS.find((p) => p.title === "Check if the Array is Sorted I");
    expect(sortedI?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/check-if-an-array-is-sorted-in-ascending-order",
    );
  });

  it("resolves TUF practice URLs onto matched sheet titles", () => {
    const infix = ALL_PROBLEMS.find(
      (p) => p.title === "Infix to Postfix Conversion using Stack",
    );
    expect(infix?.tufLink).toBe(
      "https://takeuforward.org/practice/dsa/infix-to-postfix-conversion",
    );
    const heapsTheory = ALL_PROBLEMS.find((p) => p.title === "Heaps (Theory Video)");
    expect(heapsTheory?.tufLink).toBe("https://takeuforward.org/practice/dsa/heaps-theory");
    const myth = ALL_PROBLEMS.find((p) => p.title === "Breaking The Myth");
    expect(myth?.tufLink).toBe("https://takeuforward.org/practice/dsa/breaking-the-myth");
    const digits = ALL_PROBLEMS.find((p) => p.title === "Count Digits");
    expect(digits?.tufLink).toBe(
      "https://takeuforward.org/practice/dsa/count-all-digits-of-a-number",
    );
    const trieOps = ALL_PROBLEMS.find(
      (p) => p.title === "Implement TRIE | INSERT | SEARCH | STARTSWITH",
    );
    expect(trieOps?.tufLink).toBe(
      "https://takeuforward.org/practice/dsa/trie-implementation-and-operations",
    );
    const trie2 = ALL_PROBLEMS.find((p) => p.title === "Implement Trie - 2 (Prefix Tree)");
    expect(trie2?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/trie-ii-count-words-erase",
    );
    expect(trie2?.tufLink).toBe(
      "https://takeuforward.org/practice/dsa/trie-implementation-and-advanced-operations",
    );
    const reverseEveryWord = ALL_PROBLEMS.find(
      (p) => p.title === "Reverse every word in a string",
    );
    expect(reverseEveryWord?.tufLink).toBe(
      "https://takeuforward.org/practice/dsa/reverse-every-word-in-a-string",
    );
    expect(reverseEveryWord?.articleLink).toBe(
      "https://takeuforward.org/blogs/data-structure-and-algorithm/reverse-every-word-in-a-string",
    );
    const learnCpp = ALL_PROBLEMS.find((p) => p.title === "Learn C++");
    expect(learnCpp?.tufLink).toBe("https://takeuforward.org/learning/dsa/learn-cpp");
    const rootToLeaf = ALL_PROBLEMS.find((p) => p.title === "Print root to leaf path in BT");
    expect(rootToLeaf?.tufLink).toBe(
      "https://takeuforward.org/practice/dsa/print-root-to-leaf-path-in-bt",
    );
    const print1ToN = ALL_PROBLEMS.find((p) => p.title === "Print 1 to N using recursion");
    expect(print1ToN?.tufLink).toBe(
      "https://takeuforward.org/practice/dsa/print-1-to-n-using-recursion",
    );
    const printNTo1 = ALL_PROBLEMS.find((p) => p.title === "Print N to 1 using recursion");
    expect(printNTo1?.tufLink).toBe(
      "https://takeuforward.org/practice/dsa/print-n-to-1-using-recursion",
    );
  });
});
