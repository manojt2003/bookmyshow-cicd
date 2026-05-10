
import {prismaClient} from "@repo/db/client"

export default async function Home() {
  let user = await prismaClient.user.findFirst()
  return (
    <div>
      {user?.username}
    </div>
  )
}
