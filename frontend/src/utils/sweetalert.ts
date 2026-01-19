import Swal from 'sweetalert2';

// 1. สำหรับ Error ง่ายๆ
export const showError = (message: string) => {
  return Swal.fire({
    icon: 'error',
    title: 'error...',
    text: message,
    confirmButtonColor: '#3085d6',
  });
};

// 2. สำหรับ Success
export const showSuccess = (message: string) => {
  return Swal.fire({
    icon: 'success',
    title: 'สำเร็จ!',
    text: message,
    timer: 2000,
    showConfirmButton: false,
  });
};

// 3. สำหรับ Confirm Dialog (เช่น ยืนยันการลบ)
export const showConfirm = async (title: string, text: string) => {
  const result = await Swal.fire({
    title: title,
    text: text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'ยืนยัน',
    cancelButtonText: 'ยกเลิก'
  });
  
  return result.isConfirmed; // คืนค่าเป็น true/false เลย ใช้ง่ายกว่า
};