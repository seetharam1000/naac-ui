import { Component, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
import * as i3 from "@angular/material/button";
import * as i4 from "@angular/material/card";
import * as i5 from "@angular/material/form-field";
import * as i6 from "@angular/material/input";
import * as i7 from "@angular/material/select";
const _c0 = () => [1, 2, 3, 4, 5, 6, 7];
function App_span_3_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "button", 5);
    i0.ɵɵlistener("click", function App_span_3_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.logout()); });
    i0.ɵɵtext(3, "Sign out");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" ", ctx_r1.me.username, " / ", ctx_r1.me.role, " ");
} }
function App_main_4_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "main", 6)(1, "mat-card")(2, "mat-card-content")(3, "h1");
    i0.ɵɵtext(4, "College sign in");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "form", 7);
    i0.ɵɵlistener("ngSubmit", function App_main_4_Template_form_ngSubmit_5_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.login()); });
    i0.ɵɵelementStart(6, "mat-form-field")(7, "mat-label");
    i0.ɵɵtext(8, "Username");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "input", 8);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_main_4_Template_input_ngModelChange_9_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.username, $event) || (ctx_r1.username = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "mat-form-field")(11, "mat-label");
    i0.ɵɵtext(12, "Password");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "input", 9);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_main_4_Template_input_ngModelChange_13_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.password, $event) || (ctx_r1.password = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "button", 10);
    i0.ɵɵtext(15, "Sign in");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(9);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.username);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.password);
    i0.ɵɵcontrol();
} }
function App_div_5_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_button_2_Template_button_click_0_listener() { const p_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); ctx_r1.page = p_r5; ctx_r1.error = ""; return i0.ɵɵresetView(ctx_r1.notice = ""); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const p_r5 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("active", ctx_r1.page === p_r5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", p_r5, " ");
} }
function App_div_5_ng_container_4_div_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 16)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const m_r6 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", m_r6.code, " \u00B7 ", m_r6.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r1.count(m_r6.id, true), " / ", ctx_r1.count(m_r6.id, false), " approved");
} }
function App_div_5_ng_container_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h1");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 14)(6, "mat-card")(7, "mat-card-content");
    i0.ɵɵtext(8, "Total evidence ");
    i0.ɵɵelementStart(9, "h2");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(11, "mat-card")(12, "mat-card-content");
    i0.ɵɵtext(13, "Approved ");
    i0.ɵɵelementStart(14, "h2");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "mat-card")(17, "mat-card-content");
    i0.ɵɵtext(18, "Approval rate ");
    i0.ɵɵelementStart(19, "h2");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(21, "h2");
    i0.ɵɵtext(22, "Criterion progress");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(23, App_div_5_ng_container_4_div_23_Template, 5, 4, "div", 15);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.college.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Accreditation readiness \u00B7 ", ctx_r1.college.address);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.filtered.length);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.approved);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("", ctx_r1.percent, "%");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.metrics);
} }
function App_div_5_ng_container_5_option_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 21);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const n_r8 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", n_r8);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("C", n_r8);
} }
function App_div_5_ng_container_5_mat_card_15_p_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const e_r10 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Review: ", e_r10.reviewComment);
} }
function App_div_5_ng_container_5_mat_card_15_button_13_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_ng_container_5_mat_card_15_button_13_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r11); const e_r10 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.edit(e_r10)); });
    i0.ɵɵtext(1, "Edit");
    i0.ɵɵelementEnd();
} }
function App_div_5_ng_container_5_mat_card_15_button_14_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_ng_container_5_mat_card_15_button_14_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r12); const e_r10 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.action(e_r10, "SUBMIT")); });
    i0.ɵɵtext(1, "Submit");
    i0.ɵɵelementEnd();
} }
function App_div_5_ng_container_5_mat_card_15_button_15_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_ng_container_5_mat_card_15_button_15_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r13); const e_r10 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.download(e_r10)); });
    i0.ɵɵtext(1, "Download file");
    i0.ɵɵelementEnd();
} }
function App_div_5_ng_container_5_mat_card_15_button_18_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_ng_container_5_mat_card_15_button_18_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r14); const e_r10 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.action(e_r10, "APPROVE")); });
    i0.ɵɵtext(1, " HOD approve");
    i0.ɵɵelementEnd();
} }
function App_div_5_ng_container_5_mat_card_15_button_19_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_ng_container_5_mat_card_15_button_19_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r15); const e_r10 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.action(e_r10, "RETURN")); });
    i0.ɵɵtext(1, " Return ");
    i0.ɵɵelementEnd();
} }
function App_div_5_ng_container_5_mat_card_15_button_20_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_ng_container_5_mat_card_15_button_20_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r16); const e_r10 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.action(e_r10, "APPROVE", true)); });
    i0.ɵɵtext(1, " IQAC approve");
    i0.ɵɵelementEnd();
} }
function App_div_5_ng_container_5_mat_card_15_button_21_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_ng_container_5_mat_card_15_button_21_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r17); const e_r10 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.action(e_r10, "RETURN", true)); });
    i0.ɵɵtext(1, " Return ");
    i0.ɵɵelementEnd();
} }
function App_div_5_ng_container_5_mat_card_15_label_22_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Review comment ");
    i0.ɵɵelementStart(2, "input", 27);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_5_mat_card_15_label_22_Template_input_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r18); const ctx_r1 = i0.ɵɵnextContext(4); i0.ɵɵtwoWayBindingSet(ctx_r1.comment, $event) || (ctx_r1.comment = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.comment);
    i0.ɵɵcontrol();
} }
function App_div_5_ng_container_5_mat_card_15_ul_23_li_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const a_r19 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3("", a_r19.atTime, " \u00B7 ", a_r19.actor, " \u00B7 ", a_r19.action);
} }
function App_div_5_ng_container_5_mat_card_15_ul_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ul");
    i0.ɵɵtemplate(1, App_div_5_ng_container_5_mat_card_15_ul_23_li_1_Template, 2, 3, "li", 28);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.auditRows);
} }
function App_div_5_ng_container_5_mat_card_15_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mat-card", 24)(1, "mat-card-content")(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(10);
    i0.ɵɵtemplate(11, App_div_5_ng_container_5_mat_card_15_p_11_Template, 2, 1, "p", 0);
    i0.ɵɵelementStart(12, "div", 25);
    i0.ɵɵtemplate(13, App_div_5_ng_container_5_mat_card_15_button_13_Template, 2, 0, "button", 26)(14, App_div_5_ng_container_5_mat_card_15_button_14_Template, 2, 0, "button", 26)(15, App_div_5_ng_container_5_mat_card_15_button_15_Template, 2, 0, "button", 26);
    i0.ɵɵelementStart(16, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_ng_container_5_mat_card_15_Template_button_click_16_listener() { const e_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.audits(e_r10)); });
    i0.ɵɵtext(17, "History");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(18, App_div_5_ng_container_5_mat_card_15_button_18_Template, 2, 0, "button", 26)(19, App_div_5_ng_container_5_mat_card_15_button_19_Template, 2, 0, "button", 26)(20, App_div_5_ng_container_5_mat_card_15_button_20_Template, 2, 0, "button", 26)(21, App_div_5_ng_container_5_mat_card_15_button_21_Template, 2, 0, "button", 26);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(22, App_div_5_ng_container_5_mat_card_15_label_22_Template, 3, 1, "label", 0)(23, App_div_5_ng_container_5_mat_card_15_ul_23_Template, 2, 1, "ul", 0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const e_r10 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(e_r10.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate3(" ", ctx_r1.metricName(e_r10.metricId), " \u00B7 ", ctx_r1.deptNameOf(e_r10.departmentId), " \u00B7 ", e_r10.academicYear, " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(e_r10.narrative);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(e_r10.status);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u00B7 ", e_r10.createdBy, " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", e_r10.reviewComment);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.editable(e_r10));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.editable(e_r10));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", e_r10.fileName);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", (ctx_r1.admin || ctx_r1.me.role === "HOD") && e_r10.status === "SUBMITTED");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.admin || ctx_r1.me.role === "HOD") && e_r10.status === "SUBMITTED");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.admin || ctx_r1.me.role === "IQAC") && e_r10.status === "HOD_APPROVED");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.admin || ctx_r1.me.role === "IQAC") && e_r10.status === "HOD_APPROVED");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.review);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.auditId === e_r10.id);
} }
function App_div_5_ng_container_5_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h1");
    i0.ɵɵtext(2, "Evidence register");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 17);
    i0.ɵɵlistener("click", function App_div_5_ng_container_5_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.start()); });
    i0.ɵɵtext(4, "Add evidence");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 18)(6, "label");
    i0.ɵɵtext(7, "Academic year ");
    i0.ɵɵelementStart(8, "input", 19);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_5_Template_input_ngModelChange_8_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.year, $event) || (ctx_r1.year = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "label");
    i0.ɵɵtext(10, "Criterion ");
    i0.ɵɵelementStart(11, "select", 20);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_5_Template_select_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.criterion, $event) || (ctx_r1.criterion = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(12, "option", 21);
    i0.ɵɵtext(13, "All");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(14, App_div_5_ng_container_5_option_14_Template, 2, 2, "option", 22);
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(15, App_div_5_ng_container_5_mat_card_15_Template, 24, 17, "mat-card", 23);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(8);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.year);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.criterion);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", i0.ɵɵpureFunction0(5, _c0));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.filtered);
} }
function App_div_5_ng_container_6_mat_option_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 37);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const d_r21 = ctx.$implicit;
    i0.ɵɵproperty("value", d_r21.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(d_r21.name);
} }
function App_div_5_ng_container_6_mat_option_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 37);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r22 = ctx.$implicit;
    i0.ɵɵproperty("value", m_r22.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", m_r22.code, " \u00B7 ", m_r22.title);
} }
function App_div_5_ng_container_6_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h1");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "form", 7);
    i0.ɵɵlistener("ngSubmit", function App_div_5_ng_container_6_Template_form_ngSubmit_3_listener() { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.save()); });
    i0.ɵɵelementStart(4, "mat-form-field")(5, "mat-label");
    i0.ɵɵtext(6, "Title");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "input", 29);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_6_Template_input_ngModelChange_7_listener($event) { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.form.title, $event) || (ctx_r1.form.title = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "mat-form-field")(9, "mat-label");
    i0.ɵɵtext(10, "Department");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "mat-select", 30);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_6_Template_mat_select_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.form.departmentId, $event) || (ctx_r1.form.departmentId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵtemplate(12, App_div_5_ng_container_6_mat_option_12_Template, 2, 2, "mat-option", 31);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "mat-form-field")(14, "mat-label");
    i0.ɵɵtext(15, "Metric");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "mat-select", 32);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_6_Template_mat_select_ngModelChange_16_listener($event) { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.form.metricId, $event) || (ctx_r1.form.metricId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵtemplate(17, App_div_5_ng_container_6_mat_option_17_Template, 2, 3, "mat-option", 31);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "mat-form-field")(19, "mat-label");
    i0.ɵɵtext(20, "Academic year");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "input", 33);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_6_Template_input_ngModelChange_21_listener($event) { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.form.academicYear, $event) || (ctx_r1.form.academicYear = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "mat-form-field")(23, "mat-label");
    i0.ɵɵtext(24, "Evidence narrative");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "textarea", 34);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_6_Template_textarea_ngModelChange_25_listener($event) { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.form.narrative, $event) || (ctx_r1.form.narrative = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(26, "label");
    i0.ɵɵtext(27, "Attachment (PDF, DOCX, XLSX, CSV, image; max 10 MB)");
    i0.ɵɵelementStart(28, "input", 35);
    i0.ɵɵlistener("change", function App_div_5_ng_container_6_Template_input_change_28_listener($event) { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.fileChanged($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(29, "div", 25)(30, "button", 36);
    i0.ɵɵtext(31, "Save draft");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "button", 5);
    i0.ɵɵlistener("click", function App_div_5_ng_container_6_Template_button_click_32_listener() { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.page = "Evidence"); });
    i0.ɵɵtext(33, "Cancel");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.editing ? "Edit evidence" : "New evidence");
    i0.ɵɵadvance(5);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.form.title);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.form.departmentId);
    i0.ɵɵproperty("disabled", !!ctx_r1.editing || !!ctx_r1.me.departmentId);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.departments);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.form.metricId);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.metrics);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.form.academicYear);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.form.narrative);
    i0.ɵɵcontrol();
} }
function App_div_5_ng_container_7_option_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 21);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const n_r24 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", n_r24);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("C", n_r24);
} }
function App_div_5_ng_container_7_article_22_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const e_r25 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r1.metricName(e_r25.metricId), " \u00B7 ", e_r25.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r1.deptNameOf(e_r25.departmentId), " | ", e_r25.academicYear);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(e_r25.narrative);
} }
function App_div_5_ng_container_7_article_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article");
    i0.ɵɵtemplate(1, App_div_5_ng_container_7_article_22_ng_container_1_Template, 7, 5, "ng-container", 0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const e_r25 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", e_r25.status === "APPROVED");
} }
function App_div_5_ng_container_7_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h1");
    i0.ɵɵtext(2, "SSR / AQAR evidence report");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, " Approved evidence only. This is an evidence register, not an official NAAC submission template. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label");
    i0.ɵɵtext(6, "Academic year ");
    i0.ɵɵelementStart(7, "input", 19);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_7_Template_input_ngModelChange_7_listener($event) { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.year, $event) || (ctx_r1.year = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, "Criterion ");
    i0.ɵɵelementStart(10, "select", 20);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_7_Template_select_ngModelChange_10_listener($event) { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.criterion, $event) || (ctx_r1.criterion = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(11, "option", 21);
    i0.ɵɵtext(12, "All");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(13, App_div_5_ng_container_7_option_13_Template, 2, 2, "option", 22);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div", 25)(15, "button", 38);
    i0.ɵɵlistener("click", function App_div_5_ng_container_7_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.csv()); });
    i0.ɵɵtext(16, "Export CSV");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "button", 13);
    i0.ɵɵlistener("click", function App_div_5_ng_container_7_Template_button_click_17_listener() { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.print()); });
    i0.ɵɵtext(18, "Print / Save PDF");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "section", 39)(20, "h2");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(22, App_div_5_ng_container_7_article_22_Template, 2, 1, "article", 28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(7);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.year);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.criterion);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", i0.ɵɵpureFunction0(6, _c0));
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate1("", ctx_r1.college.name, " \u2014 Approved evidence");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.filtered);
} }
function App_div_5_ng_container_8_Template(rf, ctx) { if (rf & 1) {
    const _r26 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h1");
    i0.ɵɵtext(2, "College settings");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "form", 7);
    i0.ɵɵlistener("ngSubmit", function App_div_5_ng_container_8_Template_form_ngSubmit_3_listener() { i0.ɵɵrestoreView(_r26); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.saveCollege()); });
    i0.ɵɵelementStart(4, "mat-form-field")(5, "mat-label");
    i0.ɵɵtext(6, "College name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "input", 40);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_8_Template_input_ngModelChange_7_listener($event) { i0.ɵɵrestoreView(_r26); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.college.name, $event) || (ctx_r1.college.name = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "mat-form-field")(9, "mat-label");
    i0.ɵɵtext(10, "Address");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "input", 41);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_8_Template_input_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r26); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.college.address, $event) || (ctx_r1.college.address = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "button", 42);
    i0.ɵɵtext(13, "Save");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(7);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.college.name);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.college.address);
    i0.ɵɵcontrol();
} }
function App_div_5_ng_container_9_p_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const d_r28 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", d_r28.id, " \u00B7 ", d_r28.name);
} }
function App_div_5_ng_container_9_Template(rf, ctx) { if (rf & 1) {
    const _r27 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h1");
    i0.ɵɵtext(2, "Departments");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "form", 7);
    i0.ɵɵlistener("ngSubmit", function App_div_5_ng_container_9_Template_form_ngSubmit_3_listener() { i0.ɵɵrestoreView(_r27); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.addDept()); });
    i0.ɵɵelementStart(4, "mat-form-field")(5, "mat-label");
    i0.ɵɵtext(6, "Department name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "input", 43);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_9_Template_input_ngModelChange_7_listener($event) { i0.ɵɵrestoreView(_r27); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.deptName, $event) || (ctx_r1.deptName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "button", 42);
    i0.ɵɵtext(9, "Add");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(10, App_div_5_ng_container_9_p_10_Template, 2, 2, "p", 28);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(7);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.deptName);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.departments);
} }
function App_div_5_ng_container_10_option_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 21);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const n_r30 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", n_r30);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("C", n_r30);
} }
function App_div_5_ng_container_10_p_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r31 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", m_r31.code, " \u00B7 ", m_r31.title);
} }
function App_div_5_ng_container_10_Template(rf, ctx) { if (rf & 1) {
    const _r29 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h1");
    i0.ɵɵtext(2, "Criteria and metrics");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Configure metric codes from the applicable NAAC manual.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "form", 7);
    i0.ɵɵlistener("ngSubmit", function App_div_5_ng_container_10_Template_form_ngSubmit_5_listener() { i0.ɵɵrestoreView(_r29); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.addMetric()); });
    i0.ɵɵelementStart(6, "label");
    i0.ɵɵtext(7, "Criterion ");
    i0.ɵɵelementStart(8, "select", 44);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_10_Template_select_ngModelChange_8_listener($event) { i0.ɵɵrestoreView(_r29); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.metricForm.criterion, $event) || (ctx_r1.metricForm.criterion = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵtemplate(9, App_div_5_ng_container_10_option_9_Template, 2, 2, "option", 22);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "mat-form-field")(11, "mat-label");
    i0.ɵɵtext(12, "Metric code");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "input", 45);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_10_Template_input_ngModelChange_13_listener($event) { i0.ɵɵrestoreView(_r29); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.metricForm.code, $event) || (ctx_r1.metricForm.code = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "mat-form-field")(15, "mat-label");
    i0.ɵɵtext(16, "Metric title");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "input", 29);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_10_Template_input_ngModelChange_17_listener($event) { i0.ɵɵrestoreView(_r29); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.metricForm.title, $event) || (ctx_r1.metricForm.title = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "button", 42);
    i0.ɵɵtext(19, "Add metric");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(20, App_div_5_ng_container_10_p_20_Template, 2, 2, "p", 28);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(8);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.metricForm.criterion);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", i0.ɵɵpureFunction0(5, _c0));
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.metricForm.code);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.metricForm.title);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.metrics);
} }
function App_div_5_ng_container_11_option_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 37);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const r_r33 = ctx.$implicit;
    i0.ɵɵproperty("value", r_r33);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(r_r33);
} }
function App_div_5_ng_container_11_option_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 21);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const d_r34 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", d_r34.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(d_r34.name);
} }
function App_div_5_ng_container_11_p_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const u_r35 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3(" ", u_r35.username, " \u00B7 ", u_r35.role, " \u00B7 ", u_r35.departmentId ? ctx_r1.deptNameOf(u_r35.departmentId) : "All departments", " ");
} }
function App_div_5_ng_container_11_Template(rf, ctx) { if (rf & 1) {
    const _r32 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "h1");
    i0.ɵɵtext(2, "User management");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "form", 7);
    i0.ɵɵlistener("ngSubmit", function App_div_5_ng_container_11_Template_form_ngSubmit_3_listener() { i0.ɵɵrestoreView(_r32); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.addUser()); });
    i0.ɵɵelementStart(4, "mat-form-field")(5, "mat-label");
    i0.ɵɵtext(6, "Username");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "input", 46);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_11_Template_input_ngModelChange_7_listener($event) { i0.ɵɵrestoreView(_r32); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.userForm.username, $event) || (ctx_r1.userForm.username = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "mat-form-field")(9, "mat-label");
    i0.ɵɵtext(10, "Password (8+ characters)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "input", 47);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_11_Template_input_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r32); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.userForm.password, $event) || (ctx_r1.userForm.password = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "label");
    i0.ɵɵtext(13, "Role ");
    i0.ɵɵelementStart(14, "select", 48);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_11_Template_select_ngModelChange_14_listener($event) { i0.ɵɵrestoreView(_r32); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.userForm.role, $event) || (ctx_r1.userForm.role = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵtemplate(15, App_div_5_ng_container_11_option_15_Template, 2, 2, "option", 31);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "label");
    i0.ɵɵtext(17, "Department ");
    i0.ɵɵelementStart(18, "select", 49);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function App_div_5_ng_container_11_Template_select_ngModelChange_18_listener($event) { i0.ɵɵrestoreView(_r32); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.userForm.departmentId, $event) || (ctx_r1.userForm.departmentId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(19, "option", 21);
    i0.ɵɵtext(20, "None");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(21, App_div_5_ng_container_11_option_21_Template, 2, 2, "option", 22);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "button", 42);
    i0.ɵɵtext(23, "Create user");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(24, App_div_5_ng_container_11_p_24_Template, 2, 3, "p", 28);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(7);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.userForm.username);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.userForm.password);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.userForm.role);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.roles);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.userForm.departmentId);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r1.departments);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.users);
} }
function App_div_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 11)(1, "nav");
    i0.ɵɵtemplate(2, App_div_5_button_2_Template, 2, 3, "button", 12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "main");
    i0.ɵɵtemplate(4, App_div_5_ng_container_4_Template, 24, 6, "ng-container", 0)(5, App_div_5_ng_container_5_Template, 16, 6, "ng-container", 0)(6, App_div_5_ng_container_6_Template, 34, 9, "ng-container", 0)(7, App_div_5_ng_container_7_Template, 23, 7, "ng-container", 0)(8, App_div_5_ng_container_8_Template, 14, 2, "ng-container", 0)(9, App_div_5_ng_container_9_Template, 11, 2, "ng-container", 0)(10, App_div_5_ng_container_10_Template, 21, 6, "ng-container", 0)(11, App_div_5_ng_container_11_Template, 25, 8, "ng-container", 0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r1.pages);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.page === "Dashboard");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.page === "Evidence");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.page === "New evidence");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.page === "Reports");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.page === "College");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.page === "Departments");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.page === "Metrics");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.page === "Users");
} }
function App_p_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error);
} }
function App_p_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 51);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.notice);
} }
export class App {
    http;
    title = signal('naac-ui', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    api = window.NAAC_API || '/api';
    token = sessionStorage.getItem('token') || '';
    me = null;
    page = 'Dashboard';
    error = '';
    notice = '';
    username = '';
    password = '';
    departments = [];
    metrics = [];
    evidence = [];
    users = [];
    college = { name: '', address: '' };
    deptName = '';
    metricForm = { criterion: 1, code: '', title: '' };
    userForm = {
        username: '',
        password: '',
        role: 'FACULTY',
        departmentId: null,
    };
    blank() {
        return { metricId: 0, departmentId: 0, academicYear: '2026-27', title: '', narrative: '' };
    }
    form = this.blank();
    editing = 0;
    selectedFile = null;
    year = '';
    criterion = 0;
    auditRows = [];
    auditId = 0;
    comment = '';
    constructor(http) {
        this.http = http;
        if (this.token)
            this.restore();
    }
    async request(method, path, body) {
        const headers = new HttpHeaders(this.token ? { Authorization: 'Bearer ' + this.token } : {});
        return await firstValueFrom(this.http.request(method, this.api + path, { body, headers }));
    }
    async run(fn) {
        this.error = '';
        this.notice = '';
        try {
            await fn();
        }
        catch (e) {
            this.error = e?.error?.message || e?.message || 'Request failed';
            if (e?.status === 401 && this.me)
                this.logout();
        }
    }
    async restore() {
        await this.run(async () => {
            this.me = await this.request('GET', '/me');
            await this.load();
        });
    }
    async login() {
        await this.run(async () => {
            const r = await this.request('POST', '/login', {
                username: this.username,
                password: this.password,
            });
            this.token = r.token;
            sessionStorage.setItem('token', r.token);
            this.me = r.user;
            this.password = '';
            await this.load();
        });
    }
    logout() {
        sessionStorage.removeItem('token');
        this.token = '';
        this.me = null;
        this.page = 'Dashboard';
    }
    async load() {
        this.departments = await this.request('GET', '/departments');
        this.metrics = await this.request('GET', '/metrics');
        this.evidence = await this.request('GET', '/evidence');
        this.college = await this.request('GET', '/college');
        if (this.me?.role === 'ADMIN')
            this.users = await this.request('GET', '/users');
    }
    get admin() {
        return this.me?.role === 'ADMIN';
    }
    get review() {
        return ['ADMIN', 'IQAC', 'HOD'].includes(this.me?.role || '');
    }
    get pages() {
        return [
            'Dashboard',
            'Evidence',
            'Reports',
            ...(this.admin ? ['College', 'Departments', 'Metrics', 'Users'] : []),
        ];
    }
    get filtered() {
        return this.evidence.filter((e) => (!this.year || e.academicYear === this.year) &&
            (!this.criterion ||
                this.metrics.find((m) => m.id === e.metricId)?.criterion === Number(this.criterion)));
    }
    get approved() {
        return this.filtered.filter((e) => e.status === 'APPROVED').length;
    }
    get percent() {
        return this.filtered.length ? Math.round((100 * this.approved) / this.filtered.length) : 0;
    }
    metricName(id) {
        return this.metrics.find((m) => m.id === id)?.code || String(id);
    }
    deptNameOf(id) {
        return this.departments.find((d) => d.id === id)?.name || String(id);
    }
    start() {
        this.editing = 0;
        this.form = this.blank();
        this.form.departmentId = this.me?.departmentId || 0;
        this.selectedFile = null;
        this.page = 'New evidence';
    }
    edit(e) {
        this.editing = e.id;
        this.form = {
            metricId: e.metricId,
            departmentId: e.departmentId,
            academicYear: e.academicYear,
            title: e.title,
            narrative: e.narrative,
        };
        this.selectedFile = null;
        this.page = 'New evidence';
    }
    fileChanged(ev) {
        this.selectedFile = ev.target.files?.[0] || null;
    }
    async save() {
        await this.run(async () => {
            const e = await this.request(this.editing ? 'PUT' : 'POST', this.editing ? '/evidence/' + this.editing : '/evidence', this.form);
            this.editing = e.id;
            if (this.selectedFile) {
                const fd = new FormData();
                fd.append('file', this.selectedFile);
                await this.request('POST', '/evidence/' + e.id + '/file', fd);
            }
            await this.load();
            this.page = 'Evidence';
            this.notice = 'Draft saved';
        });
    }
    async action(e, action, iqac = false) {
        await this.run(async () => {
            await this.request('POST', '/evidence/' + e.id + (iqac ? '/iqac' : '/transition'), {
                action,
                comment: this.comment,
            });
            this.comment = '';
            await this.load();
            this.notice = 'Workflow updated';
        });
    }
    async audits(e) {
        await this.run(async () => {
            this.auditRows = await this.request('GET', '/audit/' + e.id);
            this.auditId = e.id;
        });
    }
    async download(e) {
        await this.run(async () => {
            const blob = await firstValueFrom(this.http.get(this.api + '/evidence/' + e.id + '/file', {
                headers: { Authorization: 'Bearer ' + this.token },
                responseType: 'blob',
            }));
            this.saveBlob(blob, e.fileName);
        });
    }
    saveBlob(blob, name) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    csv() {
        const esc = (v) => {
            let s = String(v ?? '');
            if (/^[=+\-@\t\r]/.test(s))
                s = "'" + s;
            return '"' + s.replace(/"/g, '""') + '"';
        };
        const rows = [
            ['ID', 'Metric', 'Department', 'Year', 'Title', 'Narrative', 'Status'],
            ...this.filtered
                .filter((e) => e.status === 'APPROVED')
                .map((e) => [
                e.id,
                this.metricName(e.metricId),
                this.deptNameOf(e.departmentId),
                e.academicYear,
                e.title,
                e.narrative,
                e.status,
            ]),
        ];
        this.saveBlob(new Blob([rows.map((r) => r.map(esc).join(',')).join('\n')], {
            type: 'text/csv;charset=utf-8',
        }), 'approved-evidence.csv');
    }
    print() {
        window.print();
    }
    async addDept() {
        await this.run(async () => {
            await this.request('POST', '/departments', { name: this.deptName });
            this.deptName = '';
            await this.load();
            this.notice = 'Department created';
        });
    }
    async addMetric() {
        await this.run(async () => {
            await this.request('POST', '/metrics', this.metricForm);
            this.metricForm = { criterion: 1, code: '', title: '' };
            await this.load();
            this.notice = 'Metric created';
        });
    }
    async addUser() {
        await this.run(async () => {
            await this.request('POST', '/users', this.userForm);
            this.userForm = { username: '', password: '', role: 'FACULTY', departmentId: null };
            await this.load();
            this.notice = 'User created';
        });
    }
    async saveCollege() {
        await this.run(async () => {
            await this.request('PUT', '/college', this.college);
            this.notice = 'College updated';
        });
    }
    roles = ['ADMIN', 'IQAC', 'HOD', 'FACULTY'];
    editable(e) {
        return (['DRAFT', 'RETURNED'].includes(e.status) && (this.admin || e.createdBy === this.me?.username));
    }
    count(id, approved) {
        return this.evidence.filter((e) => e.metricId === id &&
            (!this.year || e.academicYear === this.year) &&
            (!approved || e.status === 'APPROVED')).length;
    }
    static ɵfac = function App_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || App)(i0.ɵɵdirectiveInject(HttpClient)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: App, selectors: [["app-root"]], standalone: false, decls: 8, vars: 5, consts: [[4, "ngIf"], ["class", "login", 4, "ngIf"], ["class", "shell", 4, "ngIf"], ["class", "error", 4, "ngIf"], ["class", "notice", 4, "ngIf"], ["mat-button", "", "type", "button", 3, "click"], [1, "login"], [3, "ngSubmit"], ["matInput", "", "name", "username", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "password", "name", "password", "required", "", 3, "ngModelChange", "ngModel"], ["mat-raised-button", "", "color", "primary", "type", "submit"], [1, "shell"], ["mat-button", "", 3, "active", "click", 4, "ngFor", "ngForOf"], ["mat-button", "", 3, "click"], [1, "stats"], ["class", "metric", 4, "ngFor", "ngForOf"], [1, "metric"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "filters"], ["placeholder", "All years", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], [3, "ngValue"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["class", "record", 4, "ngFor", "ngForOf"], [1, "record"], [1, "actions"], ["mat-button", "", 3, "click", 4, "ngIf"], ["placeholder", "Optional comment", 3, "ngModelChange", "ngModel"], [4, "ngFor", "ngForOf"], ["matInput", "", "name", "title", "required", "", 3, "ngModelChange", "ngModel"], ["name", "department", "required", "", 3, "ngModelChange", "ngModel", "disabled"], [3, "value", 4, "ngFor", "ngForOf"], ["name", "metric", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "year", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "narrative", 3, "ngModelChange", "ngModel"], ["type", "file", 3, "change"], ["mat-raised-button", "", "color", "primary"], [3, "value"], ["mat-raised-button", "", 3, "click"], [1, "print-report"], ["matInput", "", "name", "name", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "address", 3, "ngModelChange", "ngModel"], ["mat-raised-button", ""], ["matInput", "", "name", "dept", "required", "", 3, "ngModelChange", "ngModel"], ["name", "criterion", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "code", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "user", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "password", "name", "pass", "minlength", "8", "required", "", 3, "ngModelChange", "ngModel"], ["name", "role", 3, "ngModelChange", "ngModel"], ["name", "department", 3, "ngModelChange", "ngModel"], [1, "error"], [1, "notice"]], template: function App_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "header")(1, "strong");
            i0.ɵɵtext(2, "NAAC \u00B7 IQAC Portal");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(3, App_span_3_Template, 4, 2, "span", 0);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(4, App_main_4_Template, 16, 2, "main", 1)(5, App_div_5_Template, 12, 9, "div", 2)(6, App_p_6_Template, 2, 1, "p", 3)(7, App_p_7_Template, 2, 1, "p", 4);
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.me);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.me);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.me);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.error);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.notice);
        } }, dependencies: [i1.NgForOf, i1.NgIf, i2.ɵNgNoValidate, i2.NgSelectOption, i2.ɵNgSelectMultipleOption, i2.DefaultValueAccessor, i2.SelectControlValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.MinLengthValidator, i2.NgModel, i2.NgForm, i3.MatButton, i4.MatCard, i4.MatCardContent, i5.MatFormField, i5.MatLabel, i6.MatInput, i7.MatSelect, i7.MatOption], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(App, [{
        type: Component,
        args: [{ selector: 'app-root', standalone: false, template: "<header>\n  <strong>NAAC \u00B7 IQAC Portal</strong>\n  <span *ngIf=\"me\">\n    {{ me.username }} / {{ me.role }}\n    <button mat-button type=\"button\" (click)=\"logout()\">Sign out</button>\n  </span>\n</header>\n\n<main *ngIf=\"!me\" class=\"login\">\n  <mat-card>\n    <mat-card-content>\n      <h1>College sign in</h1>\n      <form (ngSubmit)=\"login()\">\n        <mat-form-field>\n          <mat-label>Username</mat-label>\n          <input matInput name=\"username\" [(ngModel)]=\"username\" required />\n        </mat-form-field>\n        <mat-form-field>\n          <mat-label>Password</mat-label>\n          <input matInput type=\"password\" name=\"password\" [(ngModel)]=\"password\" required />\n        </mat-form-field>\n        <button mat-raised-button color=\"primary\" type=\"submit\">Sign in</button>\n      </form>\n    </mat-card-content>\n  </mat-card>\n</main>\n<div *ngIf=\"me\" class=\"shell\">\n  <nav>\n    <button\n      *ngFor=\"let p of pages\"\n      mat-button\n      [class.active]=\"page === p\"\n      (click)=\"page = p; error = ''; notice = ''\"\n    >\n      {{ p }}\n    </button>\n  </nav>\n  <main>\n    <ng-container *ngIf=\"page === 'Dashboard'\">\n      <h1>{{ college.name }}</h1>\n      <p>Accreditation readiness \u00B7 {{ college.address }}</p>\n      <div class=\"stats\">\n        <mat-card\n          ><mat-card-content\n            >Total evidence\n            <h2>{{ filtered.length }}</h2>\n          </mat-card-content></mat-card\n        ><mat-card\n          ><mat-card-content\n            >Approved\n            <h2>{{ approved }}</h2>\n          </mat-card-content></mat-card\n        ><mat-card\n          ><mat-card-content\n            >Approval rate\n            <h2>{{ percent }}%</h2>\n          </mat-card-content></mat-card\n        >\n      </div>\n      <h2>Criterion progress</h2>\n      <div class=\"metric\" *ngFor=\"let m of metrics\">\n        <strong>{{ m.code }} \u00B7 {{ m.title }}</strong\n        ><span>{{ count(m.id, true) }} / {{ count(m.id, false) }} approved</span>\n      </div>\n    </ng-container>\n    <ng-container *ngIf=\"page === 'Evidence'\">\n      <h1>Evidence register</h1>\n      <button mat-raised-button color=\"primary\" (click)=\"start()\">Add evidence</button>\n      <div class=\"filters\">\n        <label>Academic year <input [(ngModel)]=\"year\" placeholder=\"All years\" /></label\n        ><label\n          >Criterion\n          <select [(ngModel)]=\"criterion\">\n            <option [ngValue]=\"0\">All</option>\n            <option *ngFor=\"let n of [1, 2, 3, 4, 5, 6, 7]\" [ngValue]=\"n\">C{{ n }}</option>\n          </select></label\n        >\n      </div>\n      <mat-card *ngFor=\"let e of filtered\" class=\"record\"\n        ><mat-card-content>\n          <h3>{{ e.title }}</h3>\n          <p>\n            {{ metricName(e.metricId) }} \u00B7 {{ deptNameOf(e.departmentId) }} \u00B7 {{ e.academicYear }}\n          </p>\n          <p>{{ e.narrative }}</p>\n          <strong>{{ e.status }}</strong> \u00B7 {{ e.createdBy }}\n          <p *ngIf=\"e.reviewComment\">Review: {{ e.reviewComment }}</p>\n          <div class=\"actions\">\n            <button mat-button *ngIf=\"editable(e)\" (click)=\"edit(e)\">Edit</button\n            ><button mat-button *ngIf=\"editable(e)\" (click)=\"action(e, 'SUBMIT')\">Submit</button\n            ><button mat-button *ngIf=\"e.fileName\" (click)=\"download(e)\">Download file</button\n            ><button mat-button (click)=\"audits(e)\">History</button>\n            <button\n              mat-button\n              *ngIf=\"(admin || me.role === 'HOD') && e.status === 'SUBMITTED'\"\n              (click)=\"action(e, 'APPROVE')\"\n            >\n              HOD approve</button\n            ><button\n              mat-button\n              *ngIf=\"(admin || me.role === 'HOD') && e.status === 'SUBMITTED'\"\n              (click)=\"action(e, 'RETURN')\"\n            >\n              Return\n            </button>\n            <button\n              mat-button\n              *ngIf=\"(admin || me.role === 'IQAC') && e.status === 'HOD_APPROVED'\"\n              (click)=\"action(e, 'APPROVE', true)\"\n            >\n              IQAC approve</button\n            ><button\n              mat-button\n              *ngIf=\"(admin || me.role === 'IQAC') && e.status === 'HOD_APPROVED'\"\n              (click)=\"action(e, 'RETURN', true)\"\n            >\n              Return\n            </button>\n          </div>\n          <label *ngIf=\"review\"\n            >Review comment <input [(ngModel)]=\"comment\" placeholder=\"Optional comment\"\n          /></label>\n          <ul *ngIf=\"auditId === e.id\">\n            <li *ngFor=\"let a of auditRows\">{{ a.atTime }} \u00B7 {{ a.actor }} \u00B7 {{ a.action }}</li>\n          </ul>\n        </mat-card-content></mat-card\n      >\n    </ng-container>\n    <ng-container *ngIf=\"page === 'New evidence'\">\n      <h1>{{ editing ? 'Edit evidence' : 'New evidence' }}</h1>\n      <form (ngSubmit)=\"save()\">\n        <mat-form-field\n          ><mat-label>Title</mat-label\n          ><input matInput name=\"title\" [(ngModel)]=\"form.title\" required /></mat-form-field\n        ><mat-form-field\n          ><mat-label>Department</mat-label\n          ><mat-select\n            name=\"department\"\n            [(ngModel)]=\"form.departmentId\"\n            [disabled]=\"!!editing || !!me.departmentId\"\n            required\n            ><mat-option *ngFor=\"let d of departments\" [value]=\"d.id\">{{\n              d.name\n            }}</mat-option></mat-select\n          ></mat-form-field\n        ><mat-form-field\n          ><mat-label>Metric</mat-label\n          ><mat-select name=\"metric\" [(ngModel)]=\"form.metricId\" required\n            ><mat-option *ngFor=\"let m of metrics\" [value]=\"m.id\"\n              >{{ m.code }} \u00B7 {{ m.title }}</mat-option\n            ></mat-select\n          ></mat-form-field\n        ><mat-form-field\n          ><mat-label>Academic year</mat-label\n          ><input matInput name=\"year\" [(ngModel)]=\"form.academicYear\" required /></mat-form-field\n        ><mat-form-field\n          ><mat-label>Evidence narrative</mat-label\n          ><textarea\n            matInput\n            name=\"narrative\"\n            [(ngModel)]=\"form.narrative\"\n          ></textarea></mat-form-field\n        ><label\n          >Attachment (PDF, DOCX, XLSX, CSV, image; max 10 MB)<input\n            type=\"file\"\n            (change)=\"fileChanged($event)\"\n        /></label>\n        <div class=\"actions\">\n          <button mat-raised-button color=\"primary\">Save draft</button\n          ><button mat-button type=\"button\" (click)=\"page = 'Evidence'\">Cancel</button>\n        </div>\n      </form>\n    </ng-container>\n    <ng-container *ngIf=\"page === 'Reports'\">\n      <h1>SSR / AQAR evidence report</h1>\n      <p>\n        Approved evidence only. This is an evidence register, not an official NAAC submission\n        template.\n      </p>\n      <label>Academic year <input [(ngModel)]=\"year\" placeholder=\"All years\" /></label\n      ><label\n        >Criterion\n        <select [(ngModel)]=\"criterion\">\n          <option [ngValue]=\"0\">All</option>\n          <option *ngFor=\"let n of [1, 2, 3, 4, 5, 6, 7]\" [ngValue]=\"n\">C{{ n }}</option>\n        </select></label\n      >\n      <div class=\"actions\">\n        <button mat-raised-button (click)=\"csv()\">Export CSV</button\n        ><button mat-button (click)=\"print()\">Print / Save PDF</button>\n      </div>\n      <section class=\"print-report\">\n        <h2>{{ college.name }} \u2014 Approved evidence</h2>\n        <article *ngFor=\"let e of filtered\">\n          <ng-container *ngIf=\"e.status === 'APPROVED'\">\n            <h3>{{ metricName(e.metricId) }} \u00B7 {{ e.title }}</h3>\n            <p>{{ deptNameOf(e.departmentId) }} | {{ e.academicYear }}</p>\n            <p>{{ e.narrative }}</p>\n          </ng-container>\n        </article>\n      </section>\n    </ng-container>\n    <ng-container *ngIf=\"page === 'College'\">\n      <h1>College settings</h1>\n      <form (ngSubmit)=\"saveCollege()\">\n        <mat-form-field\n          ><mat-label>College name</mat-label\n          ><input matInput name=\"name\" [(ngModel)]=\"college.name\" required /></mat-form-field\n        ><mat-form-field\n          ><mat-label>Address</mat-label\n          ><input matInput name=\"address\" [(ngModel)]=\"college.address\" /></mat-form-field\n        ><button mat-raised-button>Save</button>\n      </form>\n    </ng-container>\n    <ng-container *ngIf=\"page === 'Departments'\">\n      <h1>Departments</h1>\n      <form (ngSubmit)=\"addDept()\">\n        <mat-form-field\n          ><mat-label>Department name</mat-label\n          ><input matInput name=\"dept\" [(ngModel)]=\"deptName\" required /></mat-form-field\n        ><button mat-raised-button>Add</button>\n      </form>\n      <p *ngFor=\"let d of departments\">{{ d.id }} \u00B7 {{ d.name }}</p>\n    </ng-container>\n    <ng-container *ngIf=\"page === 'Metrics'\">\n      <h1>Criteria and metrics</h1>\n      <p>Configure metric codes from the applicable NAAC manual.</p>\n      <form (ngSubmit)=\"addMetric()\">\n        <label\n          >Criterion\n          <select name=\"criterion\" [(ngModel)]=\"metricForm.criterion\">\n            <option *ngFor=\"let n of [1, 2, 3, 4, 5, 6, 7]\" [ngValue]=\"n\">C{{ n }}</option>\n          </select></label\n        ><mat-form-field\n          ><mat-label>Metric code</mat-label\n          ><input matInput name=\"code\" [(ngModel)]=\"metricForm.code\" required /></mat-form-field\n        ><mat-form-field\n          ><mat-label>Metric title</mat-label\n          ><input matInput name=\"title\" [(ngModel)]=\"metricForm.title\" required /></mat-form-field\n        ><button mat-raised-button>Add metric</button>\n      </form>\n      <p *ngFor=\"let m of metrics\">{{ m.code }} \u00B7 {{ m.title }}</p>\n    </ng-container>\n    <ng-container *ngIf=\"page === 'Users'\">\n      <h1>User management</h1>\n      <form (ngSubmit)=\"addUser()\">\n        <mat-form-field\n          ><mat-label>Username</mat-label\n          ><input matInput name=\"user\" [(ngModel)]=\"userForm.username\" required /></mat-form-field\n        ><mat-form-field\n          ><mat-label>Password (8+ characters)</mat-label\n          ><input\n            matInput\n            type=\"password\"\n            name=\"pass\"\n            [(ngModel)]=\"userForm.password\"\n            minlength=\"8\"\n            required /></mat-form-field\n        ><label\n          >Role\n          <select name=\"role\" [(ngModel)]=\"userForm.role\">\n            <option *ngFor=\"let r of roles\" [value]=\"r\">{{ r }}</option>\n          </select></label\n        ><label\n          >Department\n          <select name=\"department\" [(ngModel)]=\"userForm.departmentId\">\n            <option [ngValue]=\"null\">None</option>\n            <option *ngFor=\"let d of departments\" [ngValue]=\"d.id\">{{ d.name }}</option>\n          </select></label\n        ><button mat-raised-button>Create user</button>\n      </form>\n      <p *ngFor=\"let u of users\">\n        {{ u.username }} \u00B7 {{ u.role }} \u00B7\n        {{ u.departmentId ? deptNameOf(u.departmentId) : 'All departments' }}\n      </p>\n    </ng-container>\n  </main>\n</div>\n<p class=\"error\" *ngIf=\"error\">{{ error }}</p>\n<p class=\"notice\" *ngIf=\"notice\">{{ notice }}</p>\n" }]
    }], () => [{ type: HttpClient }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(App, { className: "App", filePath: "src/app/app.component.ts", lineNumber: 56 }); })();
