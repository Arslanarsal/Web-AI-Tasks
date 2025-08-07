// // index.ts
// import { Queue } from 'bullmq';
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


const { Queue } = require('bullmq');
const myQueue = new Queue('my-dated-jobs', { connection });

async function temp() {
    await myQueue.upsertJobScheduler(
        'temp',
        {
            every: 60000, // every minute
            startDate: new Date('2024-10-15T00:00:00Z'), // start on October 15, 2024
            endDate: new Date('2027-11-01T00:00:00Z'), 
            immediately: true, // execute the first one immediately
        },
        {
            name: 'timed-start-job',
            data: { message: 'Starting later' },
        },
    );
}
temp();

