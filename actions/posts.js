'use server';

import { redirect } from "next/navigation";
import { storePost } from "@/lib/posts";


export async function createPost(prevState, formData) {
    const title = formData.get("title");
    const image = formData.get("image");
    const content = formData.get("content");
    console.log(title, image, content);
    let error = [];
    if (!title || title.trim().length === 0) {
      console.log("Title is missing...");
      error.push("Title is missing...");
    }
    if (!image || image.size === 0) {
      error.push("Image is missing...");
    }
    if (!content || content.trim().length === 0) {
      error.push("Content is missing...");
    }
    if (error.length > 0) {
      return { error };
    }
    await storePost({
      imageUrl: "",
      title,
      content,
      userId: 1,
    });
    redirect("/feed");
  }