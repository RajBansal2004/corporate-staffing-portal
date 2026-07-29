import api from "../lib/api";

/**
 * ===============================
 * Leave Service
 * ===============================
 */

const LeaveService = {

    /**
     * Dashboard
     */
    getDashboard() {
        return api.get("/leaves/dashboard");
    },
    getMyDashboard() {
        return api.get("/leaves/my-dashboard");
    },

    getLeaves(params = {}) {
        return api.get("/leaves", {
            params,
        });
    },

    /**
     * My Leave History
     */
    getHistory(employeeId) {
        return api.get(`/leaves/history/${employeeId}`);
    },

    /**
     * Leave Balance
     */
    getBalance(employeeId) {
        return api.get(`/leaves/balance/${employeeId}`);
    },

    /**
     * Apply Leave
     */
    applyLeave(data) {
        return api.post("/leaves", data);
    },

    /**
     * Upload Attachment
     */
    uploadAttachment(id, file) {

        const formData = new FormData();

        formData.append("attachment", file);

        return api.post(
            `/leaves/${id}/upload`,
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );
    },
    approveLeave(id) {
        return api.put(`/leaves/${id}/approve`);
    }
    ,
    rejectLeave(id, reason) {
        return api.put(`/leaves/${id}/reject`, {
            reason,
        });
    },
    /**
     * Cancel Leave
     */
    cancelLeave(id) {
        return api.put(`/leaves/${id}/cancel`);
    },

    /**
     * Delete Leave
     */
    deleteLeave(id) {
        return api.delete(`/leaves/${id}`);
    },

};

export default LeaveService;