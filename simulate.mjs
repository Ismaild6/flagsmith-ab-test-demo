import { createFlagsmithInstance } from '@flagsmith/flagsmith/isomorphic';

const ENVIRONMENT_ID = 'NTfj6saE94LvtLSfokJPga';
const FLAG_NAME = 'headline';
const VARIANT_B_TEXT = 'Build your app in 5 minutes';
const TOTAL_USERS = 300;
const CONCURRENCY = 10;

const stats = {
  control: { users: 0, conversions: 0 },
  build_in_5_minutes: { users: 0, conversions: 0 },
};
let enrolledCount = 0;

const runId = Date.now();
const userIds = Array.from(
  { length: TOTAL_USERS },
  (_, index) => `sim_${runId}_user_${index + 1}`
);

async function runWorker(queue) {
  const client = createFlagsmithInstance();
  await client.init({
    environmentID: ENVIRONMENT_ID,
    enableEvents: true,
  });

  try {
    while (queue.length > 0) {
      const userId = queue.shift();
      if (!userId) break;

      await client.identify(userId);
      const flag = client.getExperimentFlag(FLAG_NAME);

      if (flag?.experiment?.inExperiment) {
        enrolledCount += 1;
      }

      const isVariantB = flag?.value === VARIANT_B_TEXT;
      const variantKey = isVariantB ? 'build_in_5_minutes' : 'control';
      const conversionRate = isVariantB ? 0.2 : 0.1;

      stats[variantKey].users += 1;

      if (Math.random() < conversionRate) {
        client.trackEvent('signup_click');
        stats[variantKey].conversions += 1;
      }
    }

    await client.flushEvents();
  } finally {
    await client.close(5000);
  }
}

console.log(`Simulating ${TOTAL_USERS} users for experiment "${FLAG_NAME}"...`);
const queue = [...userIds];
await Promise.all(
  Array.from({ length: CONCURRENCY }, () => runWorker(queue))
);

console.log('\nSimulation complete:');
console.log(`Total users: ${TOTAL_USERS} (inExperiment: ${enrolledCount})`);
for (const [variant, data] of Object.entries(stats)) {
  const rate = data.users > 0 ? ((data.conversions / data.users) * 100).toFixed(1) : '0.0';
  console.log(
    `  ${variant}: ${data.users} users, ${data.conversions} conversions (${rate}%)`
  );
}
