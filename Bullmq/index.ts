// // index.ts
// import { Queue } from 'bullmq';
import { array2obj } from 'bullmq';
import IORedis from 'ioredis';

// // BullMQ requires a Redis connection.
const connection = new IORedis();

// const paintQueue = new Queue('paint', { connection });


// async function addJobs() {
//     try {
//         await paintQueue.setGlobalConcurrency(2);
//         const name = 'jobName';
//         const jobs = await paintQueue.addBulk([
//             { name, data: { paint: 'car' }, opts: { priority: -1 } },
//             // { name, data: { paint: 'house' } },
//             // { name, data: { paint: 'boat' } },
//         ]);

//         console.log(`Successfully added ${jobs.length} jobs.`);
//     } catch (error) {
//         console.error('Error adding jobs:', error);
//     } finally {
//         // Close the queue connection to allow the script to exit.
//         await paintQueue.close();
//     }
// }



// async function getJobs() {
//     // const counts = await paintQueue.getCountsPerPriority([5, 0]);
//     const counts = await paintQueue.getJobCounts('wait', 'completed', 'failed');
//     console.log(counts)
// }
// getJobs();
// addJobs();


array2obj

