async function get<T>(url: string): Promise<T[]> {
  const response = await fetch(url);
  const data: T[] = await response.json();
  return data;
}

type Post = {
  postId: number;
  name: string;
};

type User = {
  id: number;
  name: string;
  posts: Post[];
};

(async function () {
  const data = await get<User>("http://jsonplaceholder.com/api/posts");

  data.map((item) => {
    // after union
    console.log(item.id);

    item.posts.map((post) => {
      console.log(post.name);
    });

    // after intersection
    console.log(item.name);
  });
})();
