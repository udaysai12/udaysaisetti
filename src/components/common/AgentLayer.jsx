import { forwardRef } from 'react';

export const AgentLayer = forwardRef(function AgentLayer(_, ref) {
  return <div id="agents" ref={ref} aria-hidden="true" />;
});
