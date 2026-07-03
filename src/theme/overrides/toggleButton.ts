import { Components, Theme } from "@mui/material/styles";

export const toggleButtonOverrides: Components<Theme> = {
    MuiToggleButton: {
        // สไตล์พื้นฐานที่ทั้งคู่ใช้ร่วมกัน
        styleOverrides: {
            root: {
                textTransform: "none",
                fontWeight: "bold",
                transition: "all 0.2s ease-in-out", // ทำให้ตอนกดหรือ hover ดูนุ่มนวล
            },
        },

        variants: [
            {
                // 💊 Preset 1: โค้งมนแบบ Modern (Pill Shape)
                props: { color: "modern" },
                style: {
                    borderRadius: "50px", // โค้งมนเป็นแคปซูล
                    padding: "10px 24px", // ปุ่มอ้วนและกว้างขึ้น
                    border: "none", // เอาขอบออก
                    backgroundColor: "#f5f5f5",
                    color: "#333",
                    boxShadow: "0px 4px 12px rgba(0,0,0,0.05)", // ใส่เงาฟุ้งๆ

                    "&.Mui-selected": {
                        backgroundColor: "#212121",
                        color: "#fff",
                        boxShadow: "0px 6px 16px rgba(0,0,0,0.2)",
                        "&:hover": {
                            backgroundColor: "#424242",
                        },
                    },
                },
            },
            {
                // 🧱 Preset 2: เหลี่ยมหนาแบบ Retro
                props: { color: "retro" },
                style: {
                    borderRadius: "0px", // เหลี่ยมเป๊ะ 100%
                    padding: "8px 16px",
                    border: "3px solid #000", // ขอบดำหนาเตอะ
                    backgroundColor: "#fff",
                    color: "#000",
                    boxShadow: "4px 4px 0px #000", // เงาแข็งๆ แบบยุค 90s

                    "&.Mui-selected": {
                        backgroundColor: "#FF00FF", // สีบานเย็นแปร๊ด
                        color: "#fff",
                        transform: "translate(2px, 2px)", // เวลากดให้ปุ่มยุบลงไป
                        boxShadow: "2px 2px 0px #000", // ลดขนาดเงาตอนปุ่มยุบ
                        "&:hover": {
                            backgroundColor: "#D500D5",
                        },
                    },
                },
            },
        ],
    },
};