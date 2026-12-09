import {useConnectionState} from '@rocicorp/zero/react';

export function Status() {
  const state = useConnectionState();
  switch (state.name) {
    case 'initializing': {
      return <div>🔄 Initializing...</div>;
    }
    case 'connecting': {
      return <div title={state.reason}>🔄 Connecting...</div>;
    }
    case 'connected': {
      return <div>✅ Connected</div>;
    }
    case 'disconnected': {
      return <div title={state.reason}>🦕 Offline</div>;
    }
    case 'error': {
      return <div title={state.reason}>❌ Error</div>;
    }
    case 'needs-auth': {
      return <div>🔐 Session expired</div>;
    }
    case 'closed': {
      return <div>⏹️ Closed</div>;
    }
    default: {
      throw new Error('Unexpected connection state: ' + JSON.stringify(state));
    }
  }
}
