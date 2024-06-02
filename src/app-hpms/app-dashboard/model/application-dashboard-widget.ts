export interface ApplicationDashboardWidget {
  count: number;
  widgetTitle: string;
  widgetFooter: string;
  widgetIcon: string;
  actionButtonText: string;
}
export interface PatientCategoryResponse {
  categoryName: string;
  count: number;
}
export interface RegisteredPatientsResponse {
  year: number;
  count: number;
}
