'use strict';

module.exports = {
  id: 'adsb-radar',
  name: 'ADSB.lol Radar',
  version: '1.0.0',
  minRank: 'user',
  commands: {
    radar: {
      desc: 'Query airspace contacts (radar <lat> <lon> [radius] | mil)',
      async run(ctx, args) {
        const mode = (args[0] || 'status').toLowerCase();
        ctx.setOutput(ctx.state, `RADAR // ${mode.toUpperCase()}`, [
          'ADSB.lol plugin loaded.',
          `Args: ${args.join(' ') || '(none)'}`,
          'Next: wire live adsb.lol fetch + saves/ cache.',
        ]);
      },
    },
  },
  onUnload() {},
};
