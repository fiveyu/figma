// api/parse.js
export default async (req, res) => {
  const { prompt } = req.body;

  // 👇 替换成你在阿里云拿到的 API Key
  const API_KEY = 'sk-xxxxxx'; 

  const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${sk-b8db81776a154f9194b40a6bde7d0954}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: "qwen-max",
      input: {
        messages: [
          {
            role: "system",
            content: "你是一个UI指令解析器。请将用户的描述转化为JSON格式，只包含component和style字段。例如：{'component': 'Button', 'style': 'primary'}。不要解释，只输出JSON。"
          },
          { role: "user", content: prompt }
        ]
      }
    })
  });

  const data = await response.json();
  const aiOutput = data.output.choices[0].message.content.trim();

  // 尝试解析 JSON（如果 AI 返回纯文本，就默认用 Button/primary）
  let result;
  try {
    result = JSON.parse(aiOutput);
  } catch (e) {
    result = { component: "Button", style: "primary" };
  }

  res.json(result);
};