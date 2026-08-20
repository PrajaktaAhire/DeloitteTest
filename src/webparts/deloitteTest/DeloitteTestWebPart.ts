import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import DeloitteTest from './components/DeloitteTest';
import { IDeloitteTestProps } from './components/IDeloitteTestProps';

export interface IDeloitteTestWebPartProps {
  description: string;
}

export default class DeloitteTestWebPart
  extends BaseClientSideWebPart<IDeloitteTestWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IDeloitteTestProps> =
      React.createElement(DeloitteTest, {
        description: this.properties.description
      });

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: 'Assessment Settings'
          },
          groups: [
            {
              groupName: 'Basic Settings',
              groupFields: [
                PropertyPaneTextField('description', {
                  label: 'Description'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}