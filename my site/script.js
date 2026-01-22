// Sidebar toggle
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
menuBtn.onclick = () => sidebar.classList.toggle("show");

// Toast
function showToast(msg){
  const toast = document.createElement("div");
  toast.className="toast";
  toast.textContent=msg;
  document.body.appendChild(toast);
  setTimeout(()=>toast.remove(),3000);
}

// Student form
document.getElementById("studentForm").onsubmit=(e)=>{
  e.preventDefault();
  showToast("✅ تم حفظ بيانات الطالب بنجاح");
};

// Requests
document.getElementById("requestBtn").onclick=()=>{
  const req = document.getElementById("requestSelect").value;
  showToast(`📨 تم إرسال الطلب: ${req}`);
};

// Absence
document.getElementById("absenceBtn").onclick=()=>{
  const t=document.getElementById("absenceText").value.trim();
  if(!t) return showToast("⚠️ المرجو كتابة المبرر");
  showToast("✅ تم إرسال مبرر الغياب");
  document.getElementById("absenceText").value="";
};

// Complaints
document.getElementById("complaintBtn").onclick=()=>{
  const t=document.getElementById("complaintText").value.trim();
  if(!t) return showToast("⚠️ المرجو كتابة الشكوى");
  showToast("✅ تم إرسال الشكوى للإدارة");
  document.getElementById("complaintText").value="";
};