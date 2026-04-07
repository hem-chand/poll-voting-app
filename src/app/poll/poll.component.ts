import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormArray, FormControl } from '@angular/forms';
import { PollService } from '../poll.service';
import { Poll } from '../poll.models';

@Component({
  selector: 'app-poll',
  imports: [ReactiveFormsModule],
  templateUrl: './poll.component.html',
  styleUrl: './poll.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PollComponent implements OnInit {
  private readonly pollService = inject(PollService);
  private readonly fb = inject(FormBuilder);

  protected readonly polls = signal<Poll[]>([]);
  protected readonly isCreating = signal(false);
  protected readonly showSuccess = signal(false);

  protected readonly pollForm = this.fb.nonNullable.group({
    question: ['', [Validators.required, Validators.pattern('.*\\S.*')]],
    options: this.fb.nonNullable.array([
      this.fb.nonNullable.control('', [Validators.required, Validators.pattern('.*\\S.*')]),
      this.fb.nonNullable.control('', [Validators.required, Validators.pattern('.*\\S.*')])
    ])
  });

  get optionsFormArray(): FormArray<FormControl<string>> {
    return this.pollForm.controls.options;
  }

  ngOnInit(): void {
    this.loadPolls();
  }

  loadPolls(): void {
    this.pollService.getPolls().subscribe({
      next: (data) => this.polls.set(data),
      error: (error) => console.error('Error fetching polls:', error)
    });
  }

  addOption(): void {
    this.optionsFormArray.push(this.fb.nonNullable.control('', [Validators.required, Validators.pattern('.*\\S.*')]));
  }

  removeOption(index: number): void {
    this.optionsFormArray.removeAt(index);
  }

  createPoll(): void {
    if (this.pollForm.invalid) return;

    this.isCreating.set(true);

    const formValue = this.pollForm.getRawValue();
    const poll: Poll = {
      id: 0,
      question: formValue.question.trim(),
      options: formValue.options.map((o: string) => ({ voteOption: o.trim(), voteCount: 0 }))
    };

    this.pollService.createPoll(poll).subscribe({
      next: (createdPoll) => {
        this.polls.update(p => [createdPoll, ...p]);
        this.resetForm();
        this.isCreating.set(false);
        this.showSuccess.set(true);
        setTimeout(() => this.showSuccess.set(false), 3000);
      },
      error: (error) => {
        console.error('Error creating poll:', error);
        this.isCreating.set(false);
      }
    });
  }

  private resetForm(): void {
    this.pollForm.reset();
    this.optionsFormArray.clear();
    this.addOption();
    this.addOption();
  }

  vote(pollId: number, optionIndex: number): void {
    this.pollService.vote(pollId, optionIndex).subscribe({
      next: () => {
        this.polls.update(polls =>
          polls.map(p => {
            if (p.id !== pollId) return p;
            return {
              ...p,
              options: p.options.map((o, i) =>
                i === optionIndex ? { ...o, voteCount: o.voteCount + 1 } : o
              )
            };
          })
        );
      },
      error: (error) => console.error('Error voting on poll:', error)
    });
  }

  getTotalVotes(poll: Poll): number {
    return poll.options.reduce((sum, o) => sum + o.voteCount, 0);
  }

  getPercentage(voteCount: number, total: number): number {
    if (total === 0) return 0;
    return Math.round((voteCount / total) * 100);
  }

  getBarColor(index: number): string {
    const colors = [
      'linear-gradient(90deg, #8b5cf6, #a78bfa)',
      'linear-gradient(90deg, #ec4899, #f472b6)',
      'linear-gradient(90deg, #3b82f6, #60a5fa)',
      'linear-gradient(90deg, #10b981, #34d399)',
      'linear-gradient(90deg, #f59e0b, #fbbf24)',
      'linear-gradient(90deg, #ef4444, #f87171)',
      'linear-gradient(90deg, #06b6d4, #22d3ee)',
      'linear-gradient(90deg, #8b5cf6, #ec4899)',
    ];
    return colors[index % colors.length];
  }
}
