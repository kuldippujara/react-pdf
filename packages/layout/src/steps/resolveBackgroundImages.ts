import fetchBackgroundImage from '../image/fetchBackgroundImage';
import { SafeDocumentNode, SafeNode } from '../types';

const resolveBackgroundImages = async (node: SafeDocumentNode) => {
  const promises: Promise<void>[] = [];
  const queue: SafeNode[] = [...(node.children || [])];

  while (queue.length) {
    const current: any = queue.shift();
    if (current?.style?.backgroundImage) {
      promises.push(fetchBackgroundImage(current));
    }
    if (current?.children) queue.push(...current.children);
  }

  await Promise.all(promises);
  return node;
};

export default resolveBackgroundImages;
