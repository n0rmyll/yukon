import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo, ShowHint, SimpleButton, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class SnowDim extends RoomScene {

    constructor() {
        super("SnowDim");

        /** @type {Array<Phaser.GameObjects.Image} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            
        }

        this.tables = {}

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("snowdim-pack", "assets/media/rooms/snowdim/snowdim-pack.json");

    }

    /** @returns {void} */
    _create() {

        // bg
        const bg = this.add.image(-16, 1, "snowdim", "snowdim-bg");
        bg.setOrigin(0, 0);

        // zone
        const zone = this.add.rectangle(1220, 215, 115, 430);
        zone.alpha = 0.5;
        zone.isFilled = true;
        zone.fillColor = 65280;

        // lists
        const sort = [];

        // zone (components)
        const zoneZone = new Zone(zone);
        zoneZone.callback = () => this.onZoneClick();

        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create()
    }

    onZoneClick() {
        //this.world.client.sendMove(1210, 460)
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
