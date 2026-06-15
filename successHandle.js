import headers from "./headers.js";

function successHandle(res, todos) {
  res.writeHead(200, headers);
  res.write(
    JSON.stringify({
      status: "success",
      data: todos,
    }),
  );
  res.end();
}

export default successHandle;
