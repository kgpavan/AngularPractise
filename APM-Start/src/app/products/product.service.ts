import {Injectable} from '@angular/core';
import {Iproduct} from './product';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Observable, throwError} from 'rxjs';
import {catchError, map, tap} from 'rxjs/operators';

@Injectable()
export class ProductService{
    private _productUrl = './api/products/products.json';

    constructor(private _http : HttpClient){}

    getProducts(): Observable<Iproduct[]>{
        return this._http.get<Iproduct[]>(this._productUrl)
            .pipe(
                tap(data => console.log('All: ' + JSON.stringify(data))),
                catchError(this.handleError)
            );
    }
    getProduct(id: number): Observable<Iproduct> {
        return this.getProducts()
            .pipe(map((products: Iproduct[]) => products.find(p => p.productId === id)));
    }
    private handleError(err: HttpErrorResponse): Observable<never> {
        console.error(err.message);
        return throwError(() => err.message);
    }
}