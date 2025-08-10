import { VM } from 'vm2';

export const executeCode = (req, res) => {
  const { code } = req.body;
  console.log("code::::", code);
  const vm = new VM({ timeout: 1000, sandbox: {} });

  try {
    const result = vm.run(code);
    console.log(result);
    res.json({ output: result });
  } catch (error) {
    res.json({success:false , error: error.message });
  }
};
