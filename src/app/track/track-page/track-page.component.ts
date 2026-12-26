import {Component, computed} from '@angular/core';
import {injectTrack} from '../track.resolver';
import {Disc} from '../../disc/disc';

@Component({
    selector: 'app-track-page',
    imports: [],
    templateUrl: './track-page.component.html',
    styleUrl: './track-page.component.css',
})
export class TrackPageComponent {
    protected readonly track = injectTrack();
    protected readonly icon = computed(() => Disc.getImage(this.track().disc, 'icon', 'cover'));
}
