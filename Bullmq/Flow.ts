import { FlowProducer } from 'bullmq'
import IoRedis from 'ioredis'
const connection = new IoRedis();

const flow = new FlowProducer({ connection });

// async function main() {
//     const trees = await flow.addBulk([
//         {
//             name: 'root-job-1',
//             queueName: 'rootQueueName-1',
//             data: {},
//             children: [
//                 {
//                     name: "child-root1",
//                     data: { idx: 0, foo: 'bar' },
//                     queueName: 'childrenQueueName-1',
//                 },
//             ],
//         },
//         {
//             name: 'root-job-2',
//             queueName: 'rootQueueName-2',
//             data: {},
//             children: [
//                 {
//                     name: "child-root2",
//                     data: { idx: 1, foo: 'baz' },
//                     queueName: 'childrenQueueName-2',
//                 },
//             ],
//         },
//     ]);
// }


async function main() {
    try {
        const originalTree = await flow.add({
            name: 'root-job',
            queueName: 'topQueueName',
            data: {},
            children: [
                {
                    name: 'child-A', // Corrected: Provided a name
                    data: { idx: 0, foo: 'bar' },
                    queueName: 'childrenQueueName',
                    children: [
                        {
                            name: 'grandchild-A1', // Corrected: Provided a name
                            data: { idx: 4, foo: 'baz' },
                            queueName: 'grandchildrenQueueName',
                        },
                    ],
                    opts: {
                        failParentOnFailure: true,
                    }
                },
                {
                    name: 'child-B', // Corrected: Provided a name
                    data: { idx: 2, foo: 'foo' },
                    queueName: 'childrenQueueName',
                },
                {
                    name: 'child-C', // Corrected: Provided a name
                    data: { idx: 3, foo: 'bis' },
                    queueName: 'childrenQueueName',
                },
            ],
        });

        console.log("Flow created successfully.", originalTree);

        const { job: topJob } = originalTree;

        const tree = await flow.getFlow({
            id: topJob.id!,
            queueName: 'topQueueName',
            depth: 1,
        });

        console.log("Retrieved flow:", JSON.stringify(tree, null, 2));

    } catch (error) {
        console.error("An error occurred:", error);
    } finally {
        await connection.quit();
    }
}

main();