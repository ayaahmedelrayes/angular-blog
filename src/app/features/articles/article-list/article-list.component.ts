import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { ArticleService } from '../../../core/services/article.service';
import { Article } from '../../../core/models/models';

@Component({ standalone: false,
  selector: 'app-article-list',
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.css']
})
export class ArticleListComponent implements OnInit {
  articles: Article[] = [];
  loading = false;
  error = '';

  constructor(
    private articleService: ArticleService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('currentUser');
  }

  ngOnInit(): void {
    this.loadArticles();
  }

  loadArticles(): void {
    this.loading = true;
    this.error = '';
    this.articleService.getAll().subscribe({
      next: (articles) => {
        this.articles = articles;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onEdit(article: Article): void {
    this.router.navigate(['/editor', article.id]);
  }

  onDelete(article: Article): void {
    this.articleService.delete(article.id!).subscribe({
      next: () => {
        this.articles = this.articles.filter(a => a.id !== article.id);
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.message;
        this.cdr.detectChanges();
      }
    });
  }
}