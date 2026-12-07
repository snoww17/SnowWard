import { ZxcvbnFactory } from '@zxcvbn-ts/core';
import { adjacencyGraphs, dictionary as common } from '@zxcvbn-ts/language-common';
import { dictionary as english } from '@zxcvbn-ts/language-en';
import { dictionary as russian } from '@zxcvbn-ts/language-ru';

const estimator = new ZxcvbnFactory({
  graphs: adjacencyGraphs,
  dictionary: { ...common, ...english, ...russian },
});

self.onmessage = ({ data: { id, entries } }) => {
  try {
    const scores = entries.map(({ password, service, login }) =>
      estimator.check(password, [service, login]).score
    );
    self.postMessage({ id, scores });
  } catch {
    self.postMessage({ id, error: true });
  }
};
