export namespace systeminformation {
	
	export class SystemInformation {
	    userName: string;
	    osVersion: string;
	    architecture: string;
	    uptime: number;
	    // Go type: time
	    bootTime: any;
	    numCPUs: number;
	
	    static createFrom(source: any = {}) {
	        return new SystemInformation(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.userName = source["userName"];
	        this.osVersion = source["osVersion"];
	        this.architecture = source["architecture"];
	        this.uptime = source["uptime"];
	        this.bootTime = this.convertValues(source["bootTime"], null);
	        this.numCPUs = source["numCPUs"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

export namespace types {
	
	export class FrontendDataProcess {
	    pid: number;
	    name: string;
	    rss: string;
	    gids: number[];
	    cpuPercent: number;
	
	    static createFrom(source: any = {}) {
	        return new FrontendDataProcess(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.pid = source["pid"];
	        this.name = source["name"];
	        this.rss = source["rss"];
	        this.gids = source["gids"];
	        this.cpuPercent = source["cpuPercent"];
	    }
	}

}

