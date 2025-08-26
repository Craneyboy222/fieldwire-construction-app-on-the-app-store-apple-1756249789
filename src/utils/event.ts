import { EventEmitter } from 'events';

class AppEvents extends EventEmitter {}

export const appEvents = new AppEvents();

// Example usage:
// appEvents.on('userRegistered', (user) => {
//   console.log('User registered: ', user);
// });