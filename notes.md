npx prisma migrate dev --name init

a flag dev faz com que a migration aconteça só no ambiente de dev

#####

se a entidade tiver 2 relacionamentos diferentes com outra entidade, tem que dar nome pra relation

```
model User {
  id            String  @id @default(uuid())
  name          String
  writtenPosts  Post[]  @relation("WrittenPosts")
  favoritePosts Post[]  @relation("FavoritedPosts")
}

model Post {
  id            Int      @id @default(autoincrement())
  author        User     @relation("WrittenPosts", fields: [authorId], references: [id])
  authorId      String
  favoritedBy   User     @relation("FavoritedPosts", fields: [favoritedById], references: [id])
  favoritedById String
}

```
