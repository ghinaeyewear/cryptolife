# Push ke GitHub (sekali jalan)

1. Buat Personal Access Token: https://github.com/settings/tokens/new?scopes=repo&description=cryptolife
2. Jalankan (ganti `ghp_TOKEN` dengan token kamu):

```bash
cd /root/cryptolife-repo
curl -s -H "Authorization: token ghp_TOKEN" https://api.github.com/user/repos -d '{"name":"cryptolife","description":"Your Crypto, Made Useful — 8 everyday crypto features powered by live CoinGecko data (Superteam Long Tail track)","has_issues":true}'
git remote add origin https://ghinaeyewear:ghp_TOKEN@github.com/ghinaeyewear/cryptolife.git
git push -u origin main
```

Kalau mau private, tambahkan `"private":true` di body curl.
