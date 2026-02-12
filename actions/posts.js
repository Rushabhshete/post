"use server";

import { redirect } from "next/navigation";
import { storePost, updatePostLikeStatus } from "@/lib/posts";
import { uploadImage } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";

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

  let imageUrl;
  try {
    imageUrl = await uploadImage(image);
  } catch (error) {
    throw new Error(
      "Image Upload Failed, Post was not created. Please try again later",
    );
  }
  await storePost({
    imageUrl: imageUrl,
    title,
    content,
    userId: 1,
  });
revalidatePath('/','layout');
  redirect("/feed");
}

export async function togglePostLikeStatus(postId){
await  updatePostLikeStatus(postId,2);
revalidatePath('/','layout');
}