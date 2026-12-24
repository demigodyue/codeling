// The only door to the code runner. Runs on AWS Lambda; aws/stack.yaml gives it its settings and its few rights.
import { DynamoDBClient, UpdateItemCommand } from "@aws-sdk/client-dynamodb";
import { DeleteFunctionConcurrencyCommand, InvokeCommand, LambdaClient, PutFunctionConcurrencyCommand } from "@aws-sdk/client-lambda";
import { makeGate } from "./app.mjs";

const { TABLE, RUNNER, GATE, SITE, CAP, PER_MINUTE, RUNNER_SECONDS, RUNNER_MB, AWS_LAMBDA_FUNCTION_MEMORY_SIZE } = process.env;
const db = new DynamoDBClient({});
// Never send a program twice by itself: it would run, and cost, twice.
const lambda = new LambdaClient({ maxAttempts: 1 });

const table = {
  async add(key, amount, most, ends) {
    try {
      const r = await db.send(
        new UpdateItemCommand({
          TableName: TABLE,
          Key: { id: { S: key } },
          UpdateExpression: `ADD amount :a${ends ? " SET ends = :e" : ""}`,
          ConditionExpression: most === undefined ? undefined : "attribute_not_exists(amount) OR amount <= :room",
          ExpressionAttributeValues: { ":a": { N: String(amount) }, ...(ends && { ":e": { N: String(ends) } }), ...(most !== undefined && { ":room": { N: String(most - amount) } }) },
          ReturnValues: "UPDATED_NEW",
        }),
      );
      return Number(r.Attributes.amount.N);
    } catch (e) {
      if (e.name === "ConditionalCheckFailedException") return;
      throw e;
    }
  },
};
const runner = async (job) => JSON.parse(Buffer.from((await lambda.send(new InvokeCommand({ FunctionName: RUNNER, Payload: JSON.stringify(job) }))).Payload).toString());
// With no room to run, AWS turns visitors away itself, and that is free.
const close = () => lambda.send(new PutFunctionConcurrencyCommand({ FunctionName: GATE, ReservedConcurrentExecutions: 0 }));

export const handler = makeGate({ table, runner, close, site: SITE, cap: Number(CAP), perMinute: Number(PER_MINUTE), runnerMs: Number(RUNNER_SECONDS) * 1000, runnerMb: Number(RUNNER_MB), gateMb: Number(AWS_LAMBDA_FUNCTION_MEMORY_SIZE) });

/** Runs on the first day of each month. */
export const reopen = () => lambda.send(new DeleteFunctionConcurrencyCommand({ FunctionName: GATE }));
