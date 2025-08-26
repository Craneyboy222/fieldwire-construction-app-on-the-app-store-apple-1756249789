import express from 'express';
import http from 'http';
import { app } from './app';
import { AddressInfo } from 'net';

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

server.listen(PORT, () => {
  const address = server.address() as AddressInfo;
  console.log(`Server running on http://localhost:${address.port}`);
});
