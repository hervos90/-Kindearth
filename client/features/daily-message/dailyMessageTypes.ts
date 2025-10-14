export interface CreateDailyMessage {
  dateSend:Date;
  content?:string;
}


interface User {
  userName: string;
  profilePicture: string;
}



interface DailyMessageRead {
  isRead: boolean;
}

export interface DailyMessage {
    id:number;
    dateSend:Date;
    content?:string;
    user:User[];
    dailyMessageRead: DailyMessageRead[];
    createdAt:Date;
}