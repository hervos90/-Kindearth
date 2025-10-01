
export interface newPost {
  content?: string;
  caption?: string;
  backgroundColor?:string | null;
  mode:string;
  postType:string;
  selectedImages: string[];
}

interface Author {
  id: number;
  userName: string;
  profilePicture: string;
}

interface Like {
  isLike: boolean;
}


interface Media {
  url: string;
}

interface Count {
  comment: number;
  like: number;
}

export interface getPost {
  id:number;
  content: string;
  backgroundColor:string;
  mode:string;
  postType:string;
  createdAt:string;
  postimage:string;
  like:Like[];
  isLike:boolean;
  comment:number;
  posttitle:string;
  posttag:string;
  sheetRef:string;
  optionSheet:string;
  hasStory:string;
  reelsvideo:string;
  caption:string;
  background:string;
  visibleBoxes:string;
  author: Author;
  media: Media;
  _count: Count;
}
