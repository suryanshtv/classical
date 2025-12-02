export default (client, data) => {
  //What is data? Discord Gateway Data, Please check discord api docs
  client.manager.updateVoiceState(data);
};
