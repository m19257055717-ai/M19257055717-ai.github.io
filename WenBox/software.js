/* WenBox 软件推荐专区
 * 合作链接配置：只有在平台正式批准推广合作后，才填写 affiliateUrl。
 * 未获批准时保持 null，页面会使用官方主页，不会虚构佣金或追踪参数。
 */
const WENBOX_SOFTWARE = [
  {id:"canva",name:"Canva",category:"design",categoryName:"设计创作",tag:"在线设计",desc:"制作海报、封面、演示文稿和社交媒体图片。",audience:"适合内容创作者与学生",free:"提供免费方案，部分素材和功能需付费",officialUrl:"https://www.canva.com/",affiliateUrl:null},
  {id:"notion",name:"Notion",category:"office",categoryName:"效率办公",tag:"笔记与协作",desc:"把笔记、任务、知识库和项目资料集中管理。",audience:"适合学习规划与个人知识管理",free:"提供免费个人方案，部分协作和高级功能收费",officialUrl:"https://www.notion.com/",affiliateUrl:null},
  {id:"figma",name:"Figma",category:"design",categoryName:"设计创作",tag:"界面设计",desc:"用于网页、应用界面设计与团队原型协作。",audience:"适合 UI 设计初学者与产品开发者",free:"提供入门免费方案，专业功能按方案收费",officialUrl:"https://www.figma.com/",affiliateUrl:null},
  {id:"github",name:"GitHub",category:"developer",categoryName:"开发工具",tag:"代码托管",desc:"托管代码、管理项目版本，并使用开源协作工具。",audience:"适合编程学习者与开发者",free:"核心代码托管功能可免费使用，部分高级功能收费",officialUrl:"https://github.com/",affiliateUrl:null},
  {id:"deepseek",name:"DeepSeek",category:"ai",categoryName:"AI 工具",tag:"AI 助手",desc:"用于问答、资料整理、写作辅助和代码讨论。",audience:"适合学习、写作与日常效率场景",free:"具体可用功能和额度以官方页面为准",officialUrl:"https://www.deepseek.com/",affiliateUrl:null}
];

(() => {
  const root = document.querySelector("#softwareGrid");
  if (!root) return;
  const search = document.querySelector("#softwareSearch");
  const filters = [...document.querySelectorAll("[data-software-filter]")];
  const disclosure = document.querySelector("#softwareDisclosure");
  let active = "all";

  function render() {
    const q = (search?.value || "").trim().toLowerCase();
    const items = WENBOX_SOFTWARE.filter(item => {
      const matchesCategory = active === "all" || item.category === active;
      const haystack = [item.name,item.categoryName,item.tag,item.desc,item.audience].join(" ").toLowerCase();
      return matchesCategory && (!q || haystack.includes(q));
    });
    root.innerHTML = items.length ? items.map(item => {
      const hasAffiliate = Boolean(item.affiliateUrl);
      const target = hasAffiliate ? item.affiliateUrl : item.officialUrl;
      return `<article class="software-card">
        <div class="software-card-top"><span class="software-icon">${item.name.slice(0,1)}</span><span class="software-category">${item.categoryName}</span></div>
        <div class="software-title-row"><h3>${item.name}</h3><span class="software-tag">${item.tag}</span></div>
        <p class="software-desc">${item.desc}</p>
        <p class="software-audience">${item.audience}</p>
        <p class="software-free">${item.free}</p>
        <a class="software-link" href="${target}" target="_blank" rel="noopener noreferrer ${hasAffiliate ? "sponsored" : ""}">${hasAffiliate ? "查看推荐优惠" : "访问官方网站"} <span aria-hidden="true">↗</span></a>
        <small class="software-link-state">${hasAffiliate ? "含推广链接 · WenBox 可能获得佣金" : "官方入口 · 推广合作待开通"}</small>
      </article>`;
    }).join("") : '<div class="software-empty">没有找到匹配的软件，试试其他关键词。</div>';
    if (disclosure) disclosure.textContent = "说明：目前卡片均为软件官方入口，尚未接入推广追踪链接，因此点击不会产生 WenBox 佣金。未来若接入推广合作，会在对应卡片显著标注“广告 / 推广”，并优先说明合作关系。";
  }

  filters.forEach(button => button.addEventListener("click", () => {
    active = button.dataset.softwareFilter;
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    render();
  }));
  search?.addEventListener("input", render);
  render();
})();
