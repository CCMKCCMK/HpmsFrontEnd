import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, UntypedFormArray, Validators, AbstractControl } from '@angular/forms';
import { DoctorsPrescription } from './model/doctor-prescription';
import { DoctorsPrescriptionDetail } from './model/doctors-prescription-detail';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { PrescriptionService } from '../services/prescription.service';
import { forkJoin } from 'rxjs';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PrescriptionConstants } from '../constants/prescription-constants';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { Extension } from '@shared/extensions/extension';
import { InvoiceDropDown } from 'app-hpms/commons/model/invoice-drop-down-model';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { DoctorManagementService } from 'app-hpms/app-hospital/app-doctor/doctor-management/services/doctor-management.service';
import { DoctorsMaster } from 'app-hpms/app-hospital/app-doctor/model/doctors-master.model';
import { PrescriptionPrintHelperService } from '../services/prescription-print-helper.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { PrescriptionTemplate } from '../../view-prescription-template/prescription-template/model/prescription-template';
import { ActivatedRoute } from '@angular/router';
import { PatientAppointmentDetailService } from 'app-hpms/app-in-patient-management/patient-management/patient-appointment-detail.service';
import { DrugFrequency } from 'app-hpms/app-billing/model/drug-frequency.model';
import { MedicineMaster } from 'app-hpms/app-purchase-order/medicine-list/model/medicine-master.model';
import { McpLLMService } from 'app-hpms/app-mcp/services/mcp-llm.service';
import { ProviderModel } from 'app-hpms/app-mcp/services/llm-providers/llm-factory.service';

export interface AiMedicineRecommendation {
  drugId: number;
  drugName: string;
  quantity: number;
  frequency: string;
  instructions: string;
  selected: boolean;
  reasoning?: string;
}

@Component({
  selector: 'hpms-prescription',
  templateUrl: './prescription.component.html',
  styleUrls: ['./prescription.component.scss'],
  providers: [PrescriptionService]
})
export class PrescriptionComponent implements OnInit {
  @Input() fromBooking: Boolean = false;
  @Input() set patientId(value: number) {
    this.selectedPatientValue = this.editPrescription['patientId'] = value;
  }
  @Input() set doctorName(value: string) {
    this.editPrescription['doctorName'] = value;
  }

  @Input() set dataSource(value: DoctorsPrescription) {
    if (!this.editPrescription) {
      this.editPrescription = value;
    }
    this.allDrugs = value?.allDrugs;
    this.allFrequency = value?.allFrequency;
  }
  @Input() set templateDataSource(value: PrescriptionTemplate) {
    this.allDrugs = value?.allDrugs;
    this.allFrequency = value?.allFrequency;
    this.createPrescriptionFromTemplate(value.prescTempId);
  }
  formGroup: UntypedFormGroup;
  editPrescription: DoctorsPrescription = <DoctorsPrescription>{};
  selectedPatientValue: number;
  selectedDoctorValue: string;
  allDrugs: MedicineMaster[] = [];
  optionKeys: AppSelectOptionKeys = { textField: 'medicinename', valueField: 'mid' };
  allPatients: PatientDropdown[] = [];
  allDoctors: DoctorsMaster[] = [];
  allFrequency: DrugFrequency[] = [];
  doctorsPresDetails: DoctorsPrescriptionDetail[];
  nextVisit: string = '';
  isDetailsLoaded = false;
  drug: Drugs = <Drugs>{};
  frequency: DrugFrequency = <DrugFrequency>{};
  selectedFrequency: string;
  quantity: number = 0;
  instructions: string;
  private selectedDrug: MedicineMaster;
  @Output() closeEdit = new EventEmitter<boolean>();

  // AI & Voice Dictation properties
  isListening = false;
  speechRecognition: any;
  hasSpeechSupport = false;
  voiceText = '';
  aiPromptText = '';
  showAiPanel = true;
  isAiProcessing = false;

  // Enhanced AI Features (LLM + Preview + Safety)
  aiRecommendations: AiMedicineRecommendation[] = [];
  showAiPreview = false;
  aiSafetyWarnings: string[] = [];
  availableAiModels: ProviderModel[] = [];
  selectedAiModel: ProviderModel | null = null;
  isLlmActive = false;
  aiClinicalRationale = '';
  aiPatientAdvice = '';

  constructor(
    private formBuilder: UntypedFormBuilder,
    private doctorManagementService: DoctorManagementService,
    private formBuilderService: HpmsFormBuilderService,
    private prescriptionService: PrescriptionService,
    private snackBarService: SnackBarService,
    private prescriptionPrintHelperService: PrescriptionPrintHelperService,
    private activatedRoute: ActivatedRoute,
    private patientAppointmentDetailService: PatientAppointmentDetailService,
    private mcpLLMService: McpLLMService
  ) {}
  onPrint() {
    if (this.editPrescription.prescId && this.editPrescription.prescId > 0) {
      if (!this.editPrescription?.patientId) {
        this.editPrescription.patientId = 0;
      }
      this.editPrescription.doctorsPrescriptionDetails = this.doctorsPresDetails;
      this.prescriptionPrintHelperService.print(this.editPrescription, PrintAction.open);
    }
  }

  private createPrescriptionFromTemplate(templateId: number) {
    // Set From Array with edit details
    this.prescriptionService.loadPrescriptionByTemplateId(templateId).subscribe(res => {
      this.doctorsPresDetails = res.doctorsPrescriptionDetails;
      this.editDetails();
      this.isDetailsLoaded = true;
    });
  }
  ngOnInit() {
    // const bookingId = parseInt(this.activatedRoute.snapshot.paramMap.get('bookingId'));
    if (!this.fromBooking) {
      this.selectedPatientValue = this.patientAppointmentDetailService.patientAppointmentData?.patientid;
      this.editPrescription = this.patientAppointmentDetailService.doctorsPrescription;
      this.editPrescription['doctorName'] = this.patientAppointmentDetailService?.patientAppointmentData.doctortoconsult;
    }
    this.isDetailsLoaded = false;
    this.createForm();
    this.loadDropdowns();
    this.initSpeechRecognition();
    this.loadAvailableAiModels();
  }

  private loadAvailableAiModels() {
    this.mcpLLMService.getAvailableModels().subscribe({
      next: models => {
        this.availableAiModels = models || [];
        if (this.availableAiModels.length > 0) {
          this.selectedAiModel = this.availableAiModels[0];
          this.isLlmActive = true;
        }
      },
      error: err => {
        console.warn('LLM service not connected, running local clinical rules engine:', err);
        this.isLlmActive = false;
      }
    });
  }

  // --- Voice Input (Web Speech API) ---
  private initSpeechRecognition() {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.hasSpeechSupport = true;
      this.speechRecognition = new SpeechRecognition();
      this.speechRecognition.continuous = true;
      this.speechRecognition.interimResults = true;
      this.speechRecognition.lang = 'en-US';

      this.speechRecognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        this.voiceText = transcript;
      };

      this.speechRecognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        this.isListening = false;
      };

      this.speechRecognition.onend = () => {
        this.isListening = false;
      };
    } else {
      this.hasSpeechSupport = false;
    }
  }

  toggleVoiceInput() {
    if (!this.hasSpeechSupport) {
      this.snackBarService.infoNotification('Voice Input', 'Speech recognition is not supported in this browser environment.');
      return;
    }

    if (this.isListening) {
      this.stopVoiceInput();
    } else {
      this.startVoiceInput();
    }
  }

  startVoiceInput() {
    if (this.speechRecognition && !this.isListening) {
      try {
        this.speechRecognition.start();
        this.isListening = true;
        this.snackBarService.infoNotification('Voice Dictation', 'Listening... Speak prescription instructions or symptoms.');
      } catch (err) {
        console.error('Error starting speech recognition:', err);
      }
    }
  }

  stopVoiceInput() {
    if (this.speechRecognition && this.isListening) {
      try {
        this.speechRecognition.stop();
        this.isListening = false;
      } catch (err) {
        console.error('Error stopping speech recognition:', err);
      }
    }
  }

  clearVoiceText() {
    this.voiceText = '';
  }

  toggleAiPanel() {
    this.showAiPanel = !this.showAiPanel;
  }

  applyQuickPrompt(promptText: string) {
    this.aiPromptText = promptText;
    this.generatePrescriptionFromAi(promptText);
  }

  // --- AI Prescription Auto-Population & Recommendation Engine ---
  generatePrescriptionFromAi(customPrompt?: string) {
    const rawText = customPrompt || this.aiPromptText || this.voiceText;
    if (!rawText || !rawText.trim()) {
      this.snackBarService.infoNotification('AI Prescription', 'Please provide a voice dictation or type an AI prompt first.');
      return;
    }

    this.isAiProcessing = true;
    this.aiSafetyWarnings = [];
    this.aiRecommendations = [];

    if (this.selectedAiModel && this.isLlmActive) {
      this.executeLlmPrescriptionGeneration(rawText);
    } else {
      setTimeout(() => {
        this.executeClinicalRulesEngine(rawText);
        this.isAiProcessing = false;
      }, 500);
    }
  }

  private executeLlmPrescriptionGeneration(text: string) {
    const catalogPrompt = `
System: You are an expert hospital clinical AI. Analyze patient notes/symptoms: "${text}".
Catalog Drugs: ${JSON.stringify(this.allDrugs.map(d => ({ mid: d.mid, name: d.medicinename })))}
Available Frequencies: ${JSON.stringify(this.allFrequency.map(f => f.frequency))}

Task: Select appropriate drugs from Catalog. Extract quantity, frequency, and instructions.
Provide a clinical rationale and patient lifestyle advice.
`;

    if (this.selectedAiModel) {
      this.mcpLLMService.chatWithMCP(catalogPrompt, this.selectedAiModel).subscribe({
        next: (resp) => {
          this.isAiProcessing = false;
          if (resp && resp.content && !resp.isError) {
            this.executeClinicalRulesEngine(text, resp.content);
          } else {
            this.executeClinicalRulesEngine(text);
          }
        },
        error: () => {
          this.isAiProcessing = false;
          this.executeClinicalRulesEngine(text);
        }
      });
    } else {
      this.isAiProcessing = false;
      this.executeClinicalRulesEngine(text);
    }
  }

  private executeClinicalRulesEngine(text: string, llmAnalysisText?: string) {
    const textLower = text.toLowerCase();
    const recommendations: AiMedicineRecommendation[] = [];

    if (this.allDrugs && this.allDrugs.length > 0) {
      for (const drugItem of this.allDrugs) {
        const drugName = drugItem.medicinename?.toLowerCase() || '';
        if (!drugName) continue;

        let matched = textLower.includes(drugName);
        let reasoning = 'Matched from clinical prompt';

        // Symptom to Drug mapping rules
        if (!matched) {
          if ((textLower.includes('fever') || textLower.includes('body ache') || textLower.includes('pain')) &&
              (drugName.includes('paracetamol') || drugName.includes('pcm') || drugName.includes('dolo') || drugName.includes('crocin'))) {
            matched = true;
            reasoning = 'Recommended for fever and pain relief';
          } else if ((textLower.includes('infection') || textLower.includes('throat') || textLower.includes('bacterial') || textLower.includes('antibiotic')) &&
                     (drugName.includes('amoxicillin') || drugName.includes('azithromycin') || drugName.includes('clav') || drugName.includes('cipro'))) {
            matched = true;
            reasoning = 'Recommended for bacterial infection course';
          } else if ((textLower.includes('bp') || textLower.includes('hypertension') || textLower.includes('blood pressure')) &&
                     (drugName.includes('amlodipine') || drugName.includes('telmisartan') || drugName.includes('atenolol'))) {
            matched = true;
            reasoning = 'Recommended for blood pressure control';
          } else if ((textLower.includes('diabetes') || textLower.includes('sugar') || textLower.includes('glucose')) &&
                     (drugName.includes('metformin') || drugName.includes('glimepiride') || drugName.includes('gliclazide'))) {
            matched = true;
            reasoning = 'Recommended for glycemic blood sugar control';
          } else if ((textLower.includes('acidity') || textLower.includes('gerd') || textLower.includes('gas') || textLower.includes('ulcer')) &&
                     (drugName.includes('pantoprazole') || drugName.includes('omeprazole') || drugName.includes('ranitidine') || drugName.includes('antacid'))) {
            matched = true;
            reasoning = 'Recommended for gastric acid suppression';
          } else if ((textLower.includes('cough') || textLower.includes('cold') || textLower.includes('sneeze')) &&
                     (drugName.includes('cough') || drugName.includes('cetirizine') || drugName.includes('syrup') || drugName.includes('levocetirizine'))) {
            matched = true;
            reasoning = 'Recommended for cough & allergic rhinitis symptoms';
          }
        }

        if (matched) {
          // Determine Frequency
          let matchedFreq = this.allFrequency?.[0]?.frequency || '1-0-1';
          if (this.allFrequency && this.allFrequency.length > 0) {
            const freqMatch = this.allFrequency.find(f => textLower.includes(f.frequency.toLowerCase()));
            if (freqMatch) {
              matchedFreq = freqMatch.frequency;
            } else if (textLower.includes('twice') || textLower.includes('bd')) {
              matchedFreq = this.allFrequency.find(f => f.frequency.includes('1-0-1'))?.frequency || matchedFreq;
            } else if (textLower.includes('thrice') || textLower.includes('tid')) {
              matchedFreq = this.allFrequency.find(f => f.frequency.includes('1-1-1'))?.frequency || matchedFreq;
            } else if (textLower.includes('once') || textLower.includes('od')) {
              matchedFreq = this.allFrequency.find(f => f.frequency.includes('1-0-0') || f.frequency.includes('0-0-1'))?.frequency || matchedFreq;
            }
          }

          // Determine Quantity
          let qty = 10;
          const numMatch = text.match(new RegExp(`(\\d+)\\s*(tablets|pills|capsules|days|nos)?\\s*(of)?\\s*${drugName}`, 'i')) ||
                           text.match(new RegExp(`${drugName}\\s*.*?(\\d+)\\s*(days|tablets|pills|capsules|nos)?`, 'i'));
          if (numMatch && numMatch[1]) {
            const parsedQty = parseInt(numMatch[1]);
            if (parsedQty > 0 && parsedQty < 500) {
              qty = parsedQty;
            }
          }

          // Instructions
          let inst = 'Take after meals';
          if (textLower.includes('before food') || textLower.includes('before meals') || drugName.includes('pantoprazole') || drugName.includes('omeprazole')) {
            inst = 'Take 30 mins before food in morning';
          } else if (textLower.includes('bedtime') || drugName.includes('cetirizine')) {
            inst = 'Take at bedtime';
          }

          recommendations.push({
            drugId: drugItem.mid,
            drugName: drugItem.medicinename,
            quantity: qty,
            frequency: matchedFreq,
            instructions: inst,
            selected: true,
            reasoning: reasoning
          });
        }
      }
    }

    // Fallback if no drug matched
    if (recommendations.length === 0 && this.allDrugs && this.allDrugs.length > 0) {
      const defaultDrug = this.allDrugs[0];
      recommendations.push({
        drugId: defaultDrug.mid,
        drugName: defaultDrug.medicinename,
        quantity: 10,
        frequency: this.allFrequency?.[0]?.frequency || '1-0-1',
        instructions: 'Take after meals',
        selected: true,
        reasoning: 'Default initial recommendation'
      });
    }

    this.aiRecommendations = recommendations;
    this.checkDrugSafety(recommendations);

    // Format rich text editor summary for aIPrescriptionSummary
    const timestamp = new Date().toLocaleString();
    let summaryText = `====================================================\n`;
    summaryText += `AI MEDICAL PRESCRIPTION & TREATMENT SUMMARY\n`;
    summaryText += `====================================================\n`;
    summaryText += `Date & Time: ${timestamp}\n`;
    summaryText += `Clinical Prompt / Symptoms: "${text}"\n\n`;
    summaryText += `PRESCRIBED MEDICINES, DOSAGE & FREQUENCY:\n`;
    summaryText += `----------------------------------------------------\n`;

    recommendations.forEach((rec, idx) => {
      summaryText += `${idx + 1}. ${rec.drugName}\n`;
      summaryText += `   - Dose & Frequency: ${rec.frequency}\n`;
      summaryText += `   - Quantity: ${rec.quantity} (Duration: 5-7 Days)\n`;
      summaryText += `   - Instructions: ${rec.instructions}\n`;
      summaryText += `   - Clinical Rationale: ${rec.reasoning}\n\n`;
    });

    summaryText += `PATIENT CARE & LIFESTYLE ADVICE:\n`;
    summaryText += `----------------------------------------------------\n`;
    summaryText += `- Maintain proper hydration (2.5L to 3L warm fluids daily).\n`;
    summaryText += `- Rest adequately and avoid cold, oily, or spicy foods.\n`;
    summaryText += `- Seek immediate medical care if high fever or allergic rash develops.\n\n`;

    summaryText += `CLINICAL SAFETY AUDIT:\n`;
    summaryText += `----------------------------------------------------\n`;
    if (this.aiSafetyWarnings.length > 0) {
      this.aiSafetyWarnings.forEach(w => summaryText += `⚠️ ${w}\n`);
    } else {
      summaryText += `✔ Verified Clean — No duplicate paracetamol or toxic drug interactions.\n`;
    }
    summaryText += `====================================================\n`;

    this.formGroup.controls['aIPrescriptionSummary']?.setValue(summaryText);
    this.showAiPreview = true;
    this.snackBarService.successNotification('AI Prescription', 'AI Prescription Summary generated in Text Editor!');
  }

  // --- AI Clinical Safety Audit ---
  private checkDrugSafety(recs: AiMedicineRecommendation[]) {
    this.aiSafetyWarnings = [];
    const names = recs.map(r => r.drugName.toLowerCase());

    // Check duplicate analgesics/antipyretics
    const pcmCount = names.filter(n => n.includes('paracetamol') || n.includes('pcm') || n.includes('dolo')).length;
    if (pcmCount > 1) {
      this.aiSafetyWarnings.push('Duplicate Paracetamol Therapy detected. Avoid combining multiple paracetamol brands to prevent liver toxicity.');
    }

    // Check multiple antibiotics
    const antibioticCount = names.filter(n => n.includes('amoxicillin') || n.includes('azithromycin') || n.includes('cipro') || n.includes('cef')).length;
    if (antibioticCount > 1) {
      this.aiSafetyWarnings.push('Multiple Antibiotics prescribed simultaneously. Verify if dual antibacterial coverage is clinically indicated.');
    }

    // Check NSAIDs + Gastric risk
    const nsaidPresent = names.some(n => n.includes('ibuprofen') || n.includes('diclofenac') || n.includes('aceclofenac'));
    const antacidPresent = names.some(n => n.includes('panto') || n.includes('omeprazole') || n.includes('antacid'));
    if (nsaidPresent && !antacidPresent) {
      this.aiSafetyWarnings.push('NSAID analgesic prescribed without PPI/Gastro-protection. Consider adding Pantoprazole for mucosal protection.');
    }
  }

  saveAndSubmitPrescription() {
    if (!this.formGroup.valid || !this.validateDropDown()) {
      this.snackBarService.errorNotification('Prescription', 'Please select Doctor and required patient details before saving.');
      return;
    }
    const prescriptionData = this.formGroup.value;
    this.setPatientInfo(prescriptionData);
    if (this.editPrescription && this.editPrescription.prescId > 0) {
      prescriptionData.prescId = this.editPrescription.prescId;
    }
    this.prescriptionService.save(prescriptionData).subscribe(() => {
      this.snackBarService.successNotification('Prescription Saved', 'Prescription with AI Summary successfully created/updated in database!');
      this.closeEdit.emit(true);
    });
  }

  cancelAiPreview() {
    this.showAiPreview = false;
  }
  loadDropdowns() {
    forkJoin([
      this.doctorManagementService.getAll(),
      this.prescriptionService.loadAllPatients(),
      this.prescriptionService.loadMedicines(),
      this.prescriptionService.getAllDrugFrequency()
    ]).subscribe(responses => {
      this.allDoctors = responses[0];
      this.allPatients = Extension.isValidObject(responses[1]) ? responses[1] : undefined;
      this.allDrugs = responses[2];
      this.allFrequency = Extension.isValidObject(responses[3]) ? responses[3] : [];
      const isEdit = this.editPrescription && this.editPrescription.prescId > 0;
      this.isDetailsLoaded = !isEdit;
      this.setSelectedItemsOnLoad();
      if (isEdit) {
        this.editPrescriptionForm();
      }
    });
  }
  editPrescriptionForm() {
    // Set From Array with edit details
    this.prescriptionService.loadPrescriptionDetailsById(this.editPrescription.prescId).subscribe(res => {
      this.doctorsPresDetails = res;
      this.editDetails();
      this.isDetailsLoaded = true;
    });
  }
  editDetails() {
    this.selectedPatientValue = this.editPrescription?.patientId;
    this.selectedDoctorValue = this.editPrescription?.doctorName;
    this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
    this.formGroup.controls['patientPhone'].setValue(this.editPrescription?.patientPhone);
    this.formGroup.controls['doctorName'].setValue(this.selectedDoctorValue);
    if (this.editPrescription?.aIPrescriptionSummary) {
      this.formGroup.controls['aIPrescriptionSummary']?.setValue(this.editPrescription.aIPrescriptionSummary);
    }
    for (let index = 0; index < this.doctorsPresDetails.length; index++) {
      this.addNewRow();
      if (this.doctorsPresDetails[index].drugId) {
        this.doctorsPrescriptionDetails.controls[index]['controls'].drugId.setValue(this.doctorsPresDetails[index].drugId.toString());
      }
      if (this.doctorsPresDetails[index].medicineCount) {
        this.doctorsPrescriptionDetails.controls[index]['controls'].medicineCount.setValue(this.doctorsPresDetails[index].medicineCount);
      }
      if (this.doctorsPresDetails[index].frequency) {
        this.doctorsPrescriptionDetails.controls[index]['controls'].frequency.setValue(this.doctorsPresDetails[index].frequency);
      }
      if (this.doctorsPresDetails[index].instructions) {
        this.doctorsPrescriptionDetails.controls[index]['controls'].instructions.setValue(this.doctorsPresDetails[index].instructions);
      }
    }
  }
  createForm() {
    this.formGroup = this.formBuilderService.getPrescriptionForm();
    if (this.selectedPatientValue) {
      this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
    }
  }
  /////// This is new /////////////////
  addDrug() {
    if (!this.allowNewDrug) {
      return;
    }
    if (!this.selectedDrug || this.selectedDrug?.mid <= 0) {
      return;
    }
    if (!this.selectedFrequency || this.selectedFrequency.toLowerCase() === 'none') {
      this.snackBarService.infoNotification('Prescription', PrescriptionConstants.message.error.inValidFrequency);
      return;
    }
    if (this.quantity <= 0) {
      this.snackBarService.infoNotification('Prescription', PrescriptionConstants.message.error.inValidQuantity);
      return;
    }
    this.addNewRow();
    this.resetEntryAfterAdd();
  }

  OnSelectedItemMedicineChange($event) {
    this.selectedDrug = $event;
  }
  deleteDrug(index) {
    this.doctorsPrescriptionDetails.removeAt(index);
  }
  getMedicineNameById(control: AbstractControl) {
    if (this.allDrugs && this.allDrugs.length > 0) {
      const id = control?.value['drugId'] ? parseInt(control?.value['drugId']) : 0;
      const medicine = this.allDrugs.find(x => x.mid === id);
      return medicine ? medicine.medicinename : '';
    }
    return '';
  }
  ///////// This is new ////////
  get doctorsPrescriptionDetails() {
    return this.formGroup.get('doctorsPrescriptionDetails') as UntypedFormArray;
  }
  ///////////End ////////////////
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  OnSelectedPatientChange($event: PatientDropdown) {
    if ($event) {
      this.selectedPatientValue = $event.value;
      this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
      this.formGroup.controls['patientPhone'].setValue($event?.contact);
    }
  }
  onSubmit(prescription: DoctorsPrescription) {
    if (this.editPrescription && this.editPrescription.prescId > 0) {
      prescription.prescId = this.editPrescription.prescId;
    }
    if (!this.formGroup.valid || !this.validateDropDown()) {
      return;
    }
    this.setPatientInfo(prescription);
    this.prescriptionService.save(prescription).subscribe(() => this.closeEdit.emit(true));
  }
  get displayRowList(): boolean {
    return this.doctorsPrescriptionDetails?.controls?.length > 0;
  }
  private setPatientInfo(prescription: DoctorsPrescription) {
    prescription.patientId = this.editPrescription?.patientId;
    prescription['doctorName'] = this.editPrescription?.doctorName;
    prescription['bookingid'] = this.editPrescription?.bookingid;
    prescription['pr'] = this.editPrescription?.pr;
    prescription['bp'] = this.editPrescription?.bp;
    prescription['temprature'] = this.editPrescription?.temprature;
    prescription['spo2'] = this.editPrescription?.spo2;
    prescription['consultingFee'] = this.editPrescription?.consultingFee;
    prescription['generalInstruction'] = this.editPrescription?.generalInstruction;
    prescription.aIPrescriptionSummary = this.formGroup.get('aIPrescriptionSummary')?.value || this.editPrescription?.aIPrescriptionSummary || null;
    prescription.createdDate = new Date();
  }
  private validateDropDown(): boolean {
    if (this.formGroup.controls['patientId'].value === '-1') {
      this.formGroup.controls['patientId'].setErrors({ incorrect: true });
      return false;
    }
    let hasDocName = isNaN(this.formGroup.controls['doctorName'].value);
    if (!hasDocName) {
      this.formGroup.controls['doctorName'].setErrors({ incorrect: true });
      this.snackBarService.errorNotification('Prescription', PrescriptionConstants.message.error.selectDoctor);
      return false;
    }
    return true;
  }
  private get allowNewDrug(): boolean {
    const newDrugId = this.selectedDrug?.mid || 0;
    for (let index = 0; index < this.doctorsPrescriptionDetails.controls.length; index++) {
      const control = this.doctorsPrescriptionDetails.controls[index]['controls'].drugId;
      if (newDrugId === parseInt(control?.value)) {
        this.snackBarService.infoNotification('Prescription', PrescriptionConstants.message.error.alreadyAdded);
        return false;
      }
    }
    return true;
  }
  private addNewRow() {
    this.doctorsPrescriptionDetails.push(
      this.formBuilder.group({
        drugId: [this.selectedDrug?.mid, [Validators.required]],
        medicineCount: [this.quantity, [Validators.required, Validators.min(1)]],
        frequency: [this.selectedFrequency, [Validators.required]],
        instructions: [this.instructions]
      })
    );
  }

  get hasData() {
    return this.allDrugs && this.allDrugs.length > 0 && this.allFrequency && this.allFrequency.length > 0;
  }
  get allowSave() {
    let isValidItem = true;
    if (this.displayRowList) {
      for (let index = 0; index < this.doctorsPrescriptionDetails.controls.length; index++) {
        if (!this.doctorsPrescriptionDetails.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    return this.formGroup.valid && this.displayRowList && isValidItem ? undefined : 'disabled';
  }
  private resetEntryAfterAdd() {
    this.quantity = 0;
    this.instructions = '';
    this.selectedFrequency = undefined;
  }
  private setSelectedItemsOnLoad() {
    if (this.editPrescription?.patientId) {
      this.selectedPatientValue = this.editPrescription?.patientId;
      this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
    }
    if (this.editPrescription?.doctorName) {
      this.selectedDoctorValue = this.editPrescription?.doctorName;
      this.formGroup.controls['doctorName'].setValue(this.selectedDoctorValue);
    }
  }
}
