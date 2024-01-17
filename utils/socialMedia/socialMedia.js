import sprintf from 'sprintf';

function sendToTelegram(post) {
    const promiseTG = new Promise((resolve, reject) => {
        fetch(`${process.env.SOCIALMEDIA}/api/tg/photo`, {
            method: 'POST',
            headers: { accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({
                "title": (post["price"] ? `$${Number(post["price"]).toFixed(2).replace(/\.00$/, '.xx')} ` : "") + post["name"],
                "postID": post["_id"],
                "imgURL": post["images"][0]
            })
        }).then(res => res.json()).then(res => resolve(res)).catch(e => reject(e))

    })

    return promiseTG
}

// function sendToFacebook(post) {
//     const promiseFB = new Promise((resolve, reject) => {
//         fetch(`http://localhost:8082/api/fb/photo`, {
//             method: 'POST',
//             headers: { accept: 'application/json', 'Content-Type': 'application/json' },
//             body: JSON.stringify({
//                 "title": (post["price"] ? `$${Number(post["price"]).toFixed(2).replace(/\.00$/, '.xx')} ` : "") + post["name"],
//                 "postID": post["_id"],
//                 "imgURL": post["images"][0]
//             })
//         }).then(res => res.json()).then(res => resolve(res)).catch(e => reject(e))
//     })

//     return promiseFB
// }

// function sendToInstagram(post) {
//     let data = {
//         "title": (post["price"] ? `$${post["price"]} ` : "") + post["name"],
//         "postID": post["_id"],
//         "imgURL": post["images"][0]
//     }
//     console.log(data['imgURL'])

//     let message = sprintf(
//         "🔥 %s 🔥\n\n👉🏻 %s",
//         data['title'],
//         `https://www.thecouponhive.com/product/${data['postID']}`
//     );

//     const promiseIG = new Promise((resolve, reject) => {
//         fetch(`https://graph.facebook.com/v18.0/${process.env.IG_ID}/content_publishing_limit?fields=quota_usage&access_token=${process.env.FB_TOKEN}`)
//             .then((res) => res.json())
//             .then((res) => {
//                 if (res?.data && res?.data[0]['quota_usage'] < 50) {
//                     //send to ig
//                     fetch(`https://graph.facebook.com/v18.0/${process.env.IG_ID}/media?image_url=${data['imgURL']}&caption=${message}&access_token=${process.env.FB_TOKEN}`,
//                         {
//                             method: "POST",
//                             headers: { "Content-Type": "application/json" }
//                         })
//                         .then((res) => res.json())
//                         .then((res) => {
//                             console.log(res);
//                             resolve(res)
//                         })
//                         .catch((e) => {
//                             console.log(e);
//                             reject(e)
//                         });
//                 }
//             })
//             .catch(e => console.log(e))
//     })

//     return promiseIG
// }

// module.exports = { sendToFacebook, sendToInstagram, sendToTelegram }

module.exports = { sendToTelegram }