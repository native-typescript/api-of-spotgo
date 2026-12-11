import {type} from "arktype";
export const schema = type({orderId: type(`string`)}).onUndeclaredKey(`reject`);
