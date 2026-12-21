import fs from "node:fs";
import path from "node:path";

export interface PinterestBoard {
  id: string;
  name: string;
  silo: string;
  description: string;
  seasonalLeadWindow: string;
}

export interface PinterestPin {
  id: string;
  articlePath: string;
  boardId: string;
  filename: string;
  template: string;
  title: string;
  description: string;
  overlayHeadline: string;
  overlaySubhead: string;
  altText: string;
  palette: string[];
  publishWindow: string;
}

interface PinterestDataset {
  boards: PinterestBoard[];
  pins: PinterestPin[];
}

function loadDataset(): PinterestDataset {
  const filePath = path.join(process.cwd(), "content", "pinterest-pins.json");
  if (!fs.existsSync(filePath)) return { boards: [], pins: [] };
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as PinterestDataset;
}

export function getAllBoards(): PinterestBoard[] {
  return loadDataset().boards || [];
}

export function getBoardById(id: string): PinterestBoard | undefined {
  return getAllBoards().find((b) => b.id === id);
}

export function getPinsForArticle(articlePath: string): PinterestPin[] {
  return (loadDataset().pins || []).filter(
    (p) => p.articlePath === articlePath
  );
}
