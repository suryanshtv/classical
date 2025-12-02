export default (client, id) => {
  client.logger.log(`Shard #${id} Ready`, "ready")
}
