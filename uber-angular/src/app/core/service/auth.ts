import { computed, inject, Service, signal } from '@angular/core';
import { LoginResponseDTO, Role, SignUpDTO, UserDTO } from '../models';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';

@Service()
export class Auth {
    token = signal<string | null>(localStorage.getItem('accessToken'));
    private http = inject(HttpClient);

    user = computed(() => {
        const t = this.token();
        if (t == null) {
            return null;
        }
        return this.decodeJwtToken(t);

    })

    private decodeJwtToken(token: string): { id: number, email: string, roles: Role[] } | null {
        try {
            const part = token.split('.')[1];
            const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
            const json = atob(base64);
            const payload = JSON.parse(json);
            return { id: Number(payload.sub), email: payload.email, roles: payload.roles };



        }
        catch {
            return null;
        }

    }

    isLoggedIn = computed(() => this.user() != null);

    hasRole(role: Role): boolean {
        return this.user()?.roles.includes(role) ?? false;

    }

    setToken(token: string | null) {
        this.token.set(token);

        if (token == null) {
            localStorage.removeItem('accessToken');
        }
        else {
            localStorage.setItem('accessToken', token);
        }
    }

    logout() {
        this.setToken(null);
    }

    signUp(dto: SignUpDTO) {
        return this.http.post<UserDTO>('/api/auth/signUp', dto);
    }

    login(email: string, password: string): Observable<void> {
        return this.http.post<LoginResponseDTO>('/api/auth/login', { email, password }).pipe(
            tap(r => this.setToken(r.accessToken)),
            map(() => undefined)
        )
    }

    refresh(): Observable<string> {
        return this.http.post<LoginResponseDTO>('/api/auth/refresh', {}).pipe(
            tap(r => this.setToken(r.accessToken)),
            map(r => r.accessToken)
        )
    }

}
