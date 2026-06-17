import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
} from "@nestjs/websockets";

import { Server, Socket } from "socket.io";
import { MessagesService } from "./messages.service";

@WebSocketGateway({
  cors: { origin: "*" },
})
export class MessagesGateway implements OnGatewayConnection {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly messagesService: MessagesService) {}

  handleConnection(socket: Socket) {
    console.log("User connected:", socket.id);
  }

  // JOIN ROOM
  @SubscribeMessage("joinRoom")
  handleJoinRoom(
    @MessageBody() data: any,
    @ConnectedSocket() socket: Socket,
  ) {
    const userId = Number(data.userId);

    socket.join(`user_${userId}`);

    console.log(`User ${userId} joined room`);
  }

  // SEND MESSAGE
  @SubscribeMessage("sendMessage")
  @SubscribeMessage("sendMessage")
async handleSendMessage(@MessageBody() data: any) {
  const message =
    await this.messagesService.sendMessage(
      data.senderId,
      data.receiverId,
      data.text,
    );

  this.server
    .to(`user_${data.receiverId}`)
    .emit("newMessage", message);

  this.server
    .to(`user_${data.senderId}`)
    .emit("newMessage", message);

  return message;
}
}