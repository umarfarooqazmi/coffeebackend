require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000
const githubData = {
  "login": "umarfarooqazmi",
  "id": 140789029,
  "node_id": "U_kgDOCGRFJQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/140789029?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/umarfarooqazmi",
  "html_url": "https://github.com/umarfarooqazmi",
  "followers_url": "https://api.github.com/users/umarfarooqazmi/followers",
  "following_url": "https://api.github.com/users/umarfarooqazmi/following{/other_user}",
  "gists_url": "https://api.github.com/users/umarfarooqazmi/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/umarfarooqazmi/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/umarfarooqazmi/subscriptions",
  "organizations_url": "https://api.github.com/users/umarfarooqazmi/orgs",
  "repos_url": "https://api.github.com/users/umarfarooqazmi/repos",
  "events_url": "https://api.github.com/users/umarfarooqazmi/events{/privacy}",
  "received_events_url": "https://api.github.com/users/umarfarooqazmi/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Umar Farooq Azmi",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": "umarfarooqazmi",
  "public_repos": 3,
  "public_gists": 0,
  "followers": 1,
  "following": 6,
  "created_at": "2023-07-28T06:19:56Z",
  "updated_at": "2025-08-28T12:20:21Z"
}
app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.get('/twitter', (req, res) => {
  res.send('umarfarooqazmi')
})

app.get("/login", (req, res) => {
  res.send('<h1> please login at coffee aur code</h1>')
}) 

app.get('/youtube', (req,res)=>{
  res.send("<h2> coffee aur code</h2>")
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
app.get('/github', (req, res) =>{
  res.json(githubData)
})