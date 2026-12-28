export async function onRequestPost({ request, env }) {
try {
const { query } = await request.json();

if (!query || typeof query !== "string") {
return Response.json(
{ error: "Please enter a food name." },
{ status: 400 }
);
}

const response = await fetch(
`https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${env.USDA_API_KEY}`,
{
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({
query: query.slice(0, 100),
pageSize: 15
})
}
);

const data = await response.json();

return Response.json(data, {
status: response.status
});
} catch {
return Response.json(
{ error: "Food search is temporarily unavailable." },
{ status: 500 }
);
}
}

