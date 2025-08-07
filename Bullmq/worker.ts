import { Job, Worker } from "bullmq";
import IORedis from 'ioredis';

const connection = new IORedis()
async function main() {
    try {
        const myWorker = new Worker(
            'paint',
            async (job: Job) => {
                return 0;
            },
            {
                concurrency: 10,
                connection,
                removeOnFail: { count: 10 },
                removeOnComplete: { count: 5000 },
            },

        );
    } catch (error) {
        console.log(error)
    }
}