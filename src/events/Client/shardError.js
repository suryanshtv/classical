export default (client, error, id) => {
  client.logger.log(`Shard #${id} Errored`, "error")
}
