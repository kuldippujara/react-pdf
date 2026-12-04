import { isNil } from '@react-pdf/fns';

import { SafeNode } from '../types';

const getTop = (node: SafeNode) => node.box?.top || 0;

const hasFixedHeight = (node: SafeNode) => !isNil(node.style?.height);

const splitNode = (node: SafeNode, height: number) => {
  if (!node) return [null, null];

  const nodeTop = getTop(node);

  let current: SafeNode;
  if (node.style?.backgroundImage) {
    current = Object.assign({}, node, {
      no_bottom: true,
      box: { ...node.box },
      style: { ...node.style },
    });
  } else {
    current = Object.assign({}, node, {
      box: {
        ...node.box,
        borderBottomWidth: 0,
      },
      style: {
        ...node.style,
        marginBottom: 0,
        paddingBottom: 0,
        borderBottomWidth: 0,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
      },
    });
  }

  current.style.height = height - nodeTop;

  const nextHeight = hasFixedHeight(node)
    ? node.box.height - (height - nodeTop)
    : null;

  let next: SafeNode;
  if (node.style?.backgroundImage) {
    next = Object.assign({}, node, {
      no_top: true,
      box: { ...node.box },
      style: { ...node.style },
    });
  } else {
    next = Object.assign({}, node, {
      box: {
        ...node.box,
        top: 0,
        borderTopWidth: 0,
      },
      style: {
        ...node.style,
        marginTop: 0,
        paddingTop: 0,
        borderTopWidth: 0,
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
      },
      props: {
        ...node.props,
        bookmark: null,
      },
    });
  }

  if (nextHeight) {
    next.style.height = nextHeight;
  }

  return [current, next];
};

export default splitNode;
