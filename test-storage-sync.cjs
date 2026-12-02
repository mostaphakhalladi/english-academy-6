// Wait for durable application writes, not arbitrary delays.
async function persisted(page,fn,...args){await page.waitForFunction(()=>!document.body.hasAttribute('data-save-pending'));return page.evaluate(fn,...args);}
module.exports={persisted};
