/** www.startmessaging.com/anything -> https://startmessaging.com/anything, permanently. */
export default {
  fetch(request) {
    const url = new URL(request.url);
    return Response.redirect(`https://startmessaging.com${url.pathname}${url.search}`, 308);
  },
};
