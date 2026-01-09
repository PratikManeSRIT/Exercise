import frappe


@frappe.whitelist(allow_guest=True)
def get_questionnaire(job_opening):
    if not job_opening:
        return []

    designation = frappe.db.get_value("Job Opening",job_opening,"designation" )

    if not designation:
        return []
    response = {
        "designation":designation,
        "questions":frappe.get_all("Job Applicant Questionnaire",{"parent":designation},["question","question_type","mandatory"])
    }
    return response