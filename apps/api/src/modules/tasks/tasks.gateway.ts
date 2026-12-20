import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { TaskDto } from '@electcare/shared-types';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
  namespace: '/tasks',
})
export class TasksGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger = new Logger('TasksGateway');
  private userSocketMap = new Map<string, string[]>(); // userId -> socketIds

  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      const sockets = this.userSocketMap.get(userId) || [];
      sockets.push(client.id);
      this.userSocketMap.set(userId, sockets);
      client.join(`user_${userId}`);
      this.logger.log(`User ${userId} connected to Tasks Gateway on socket ${client.id}`);
    }
  }

  handleDisconnect(client: Socket) {
    for (const [userId, sockets] of this.userSocketMap.entries()) {
      const filtered = sockets.filter((id) => id !== client.id);
      if (filtered.length > 0) {
        this.userSocketMap.set(userId, filtered);
      } else {
        this.userSocketMap.delete(userId);
      }
    }
  }

  notifyTaskAssigned(userId: string, task: TaskDto) {
    this.server.to(`user_${userId}`).emit('task:assigned', task);
  }

  notifyTaskUpdated(userId: string, task: TaskDto) {
    this.server.to(`user_${userId}`).emit('task:updated', task);
  }

  notifyTaskCompleted(userId: string, taskId: string) {
    this.server.to(`user_${userId}`).emit('task:completed', { taskId });
  }
}
