import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, from, concatMap, finalize } from 'rxjs';
import { SummaryQuestion } from '../models/document.model';
import { mockSummaryAnswers, summaryQuestions } from '../data/mock-documents';

@Injectable({ providedIn: 'root' })
export class SummaryService {
  private readonly isOpenSubject = new BehaviorSubject<boolean>(false);
  private readonly isGeneratingSubject = new BehaviorSubject<boolean>(false);
  private readonly questionsSubject = new BehaviorSubject<SummaryQuestion[]>([]);

  readonly isOpen$ = this.isOpenSubject.asObservable();
  readonly isGenerating$ = this.isGeneratingSubject.asObservable();
  readonly questions$ = this.questionsSubject.asObservable();

  openPanel(): void {
    this.isOpenSubject.next(true);
  }

  closePanel(): void {
    this.isOpenSubject.next(false);
  }

  startStreaming(): void {
    this.isGeneratingSubject.next(true);
    this.openPanel();

    const initial: SummaryQuestion[] = summaryQuestions.map((question, idx) => ({
      id: `q-${idx}`,
      question,
      answer: '',
      isLoading: false,
      isComplete: false,
    }));
    this.questionsSubject.next(initial);

    from(summaryQuestions)
      .pipe(
        concatMap((question, index) => this.streamAnswer(question, mockSummaryAnswers[index], index)),
        finalize(() => this.isGeneratingSubject.next(false))
      )
      .subscribe();
  }

  private streamAnswer(question: string, answer: string, index: number): Observable<void> {
    return new Observable<void>((observer) => {
      this.questionsSubject.next(
        this.questionsSubject.value.map((q, idx) =>
          idx === index ? { ...q, isLoading: true, answer: '' } : q
        )
      );

      let currentAnswer = '';
      let position = 0;
      const interval = setInterval(() => {
        currentAnswer += answer[position];
        position += 1;

        this.questionsSubject.next(
          this.questionsSubject.value.map((q, idx) =>
            idx === index ? { ...q, answer: currentAnswer } : q
          )
        );

        if (position >= answer.length) {
          clearInterval(interval);
          this.questionsSubject.next(
            this.questionsSubject.value.map((q, idx) =>
              idx === index
                ? { ...q, isLoading: false, isComplete: true, answer: currentAnswer }
                : q
            )
          );

          setTimeout(() => {
            observer.next();
            observer.complete();
          }, 200);
        }
      }, 15);

      return () => clearInterval(interval);
    });
  }
}
