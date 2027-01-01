async function deliverWebhook(event, destinationUrl) {
  try {
    const result = await fetch(destinationUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id : event.id,
        type : event.type,
        payload : event.payload
      }),
    });

    return {success : result.ok, statusCode : result.status};
  } catch (error) {
    return { success : false, statusCode : null}
  }
}

export default deliverWebhook;
